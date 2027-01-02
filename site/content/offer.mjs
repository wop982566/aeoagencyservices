// The time-limited offer. It shows itself from the first day and disappears after the last one, on every page, with no new upload needed.
// To run another: change the dates and the words here, and OFFER_LINE below.
export const OFFER = {from: '2027-01-01', until: '2027-01-31', by: 'January 31', half: 0.5};
export const OFFER_LINE = 'Companies that book a call by 31 January 2027 pay half price for their first month on any plan they pay monthly. It is not combined with the lower price for paying 3 or 6 months ahead. From the second month the normal price applies.';
export const offerOn = (d = new Date()) => d.toISOString().slice(0, 10) <= OFFER.until;
