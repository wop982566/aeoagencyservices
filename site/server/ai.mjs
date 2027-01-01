// The only file that talks to an AI provider.
// Switch providers with one setting: AI_PROVIDER=openai (default) or AI_PROVIDER=claude.
//   openai: OPENAI_API_KEY, optional OPENAI_MODEL (default gpt-5.4-mini)
//   claude: ANTHROPIC_API_KEY, optional CLAUDE_MODEL (default claude-opus-5-6; claude-haiku-5-5 costs far less)
// Both expose the same two calls:
//   data({system, input, schema, name}) -> an object that matches the JSON schema
//   answer(question)                    -> {text, sources: [url]} after searching the web
const LIMIT = 50000;

function openai(env, doFetch) {
  const model = env('OPENAI_MODEL') || 'gpt-5.4-mini';
  const call = async body => {
    const r = await doFetch('https://api.openai.com/v1/responses', {
      method: 'POST', signal: AbortSignal.timeout(LIMIT),
      headers: {'content-type': 'application/json', authorization: `Bearer ${env('OPENAI_API_KEY')}`},
      body: JSON.stringify({model, store: false, ...body})
    });
    const j = await r.json();
    if (!r.ok || j.error) throw new Error(`openai ${r.status} ${j.error?.code || j.error?.type || ''}`);
    if (j.status === 'incomplete') throw new Error(`openai incomplete ${j.incomplete_details?.reason || ''}`);
    const parts = j.output.filter(x => x.type === 'message').flatMap(x => x.content);
    return {
      text: parts.map(p => p.text || '').join(''),
      sources: parts.flatMap(p => p.annotations || []).map(a => a.url).filter(Boolean)
    };
  };
  return {
    name: 'ChatGPT', ready: !!env('OPENAI_API_KEY'),
    data: async ({system, input, schema, name}) => JSON.parse((await call({
      instructions: system, input, max_output_tokens: 6000,
      text: {format: {type: 'json_schema', name, schema, strict: true}}
    })).text),
    answer: q => call({input: q, tools: [{type: 'web_search'}], tool_choice: 'required', max_output_tokens: 4000})
  };
}

function claude(env) {
  const model = env('CLAUDE_MODEL') || 'claude-opus-5-6';
  let client;
  const call = async body => {
    if (!client) {
      const {default: Anthropic} = await import('@anthropic-ai/sdk');
      client = new Anthropic({apiKey: env('ANTHROPIC_API_KEY'), baseURL: env('ANTHROPIC_BASE_URL') || undefined, timeout: LIMIT, maxRetries: 1});
    }
    // if a safety check declines a harmless question, the API retries it on another model (Haiku has no such fallback)
    const rescue = /haiku/.test(model) ? {} : {betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default'};
    return client.beta.messages.create({model, max_tokens: 16000, ...rescue, ...body});
  };
  const words = m => m.content.filter(b => b.type === 'text').map(b => b.text).join('');
  return {
    name: 'Claude', ready: !!env('ANTHROPIC_API_KEY'),
    data: async ({system, input, schema}) => {
      const m = await call({system, messages: [{role: 'user', content: input}], output_config: {effort: 'low', format: {type: 'json_schema', schema}}});
      if (m.stop_reason !== 'end_turn') throw new Error(`claude ${m.stop_reason}`);
      return JSON.parse(words(m));
    },
    answer: async q => {
      const messages = [{role: 'user', content: q}];
      let text = '', sources = [];
      for (let turn = 0; turn < 3; turn++) {
        const m = await call({messages, tools: [{type: 'web_search_20260318', name: 'web_search', max_uses: 3}], output_config: {effort: 'low'}});
        text += words(m);
        sources = sources.concat(m.content.filter(b => b.type === 'text').flatMap(b => b.citations || []).map(c => c.url).filter(Boolean));
        if (m.stop_reason !== 'pause_turn') {
          if (m.stop_reason !== 'end_turn') throw new Error(`claude ${m.stop_reason}`);
          break;
        }
        messages.push({role: 'assistant', content: m.content});
      }
      return {text, sources};
    }
  };
}

export const ai = (env, doFetch = fetch) => (env('AI_PROVIDER') || 'openai').toLowerCase() === 'claude' ? claude(env) : openai(env, doFetch);
