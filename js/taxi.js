/** Taxi page: lead form settings (read by js/home.js) and the break-even calculator. */
(function () {
  const $ = (id) => document.getElementById(id);
  const value = (id) => $(id).value.trim();
  const label = (id) => $(id).selectedOptions[0].text;

  window.pageLeadForm = {
    subject: 'New taxi PPC audit request',
    greeting: "Hi Mostafiz, I'd like a free Taxi PPC audit.",
    receivedText: 'Thank you! I have your details and will prepare your 48-hour fleet audit.',
    getLead: () => ({
      Company: value('fleetName'),
      Name: value('contactPerson'),
      Phone: value('contactPhone'),
      Email: value('contactEmail'),
      'Service area': value('serviceArea'),
      'Fleet size': label('fleetSize'),
      'Ad budget': label('adBudget'),
      Goal: value('fleetChallenge') || 'Not specified'
    })
  };

  // Break-even cost per call = fare x booking rate x share of the fare kept
  const CASE_STUDY_COST_PER_CALL = 4.92;
  const money = (n) => '$' + n.toFixed(2);
  const update = () => {
    const fare = Number($('calcFare').value);
    const booked = Number($('calcBooked').value);
    const margin = Number($('calcMargin').value);
    const breakEven = fare * (booked / 10) * (margin / 100);
    const left = breakEven - CASE_STUDY_COST_PER_CALL;

    $('calcFareOut').textContent = '$' + fare;
    $('calcBookedOut').textContent = booked;
    $('calcMarginOut').textContent = margin + '%';
    $('calcResult').textContent = money(breakEven);
    $('calcCompare').textContent = `The Montreal fleet paid ${money(CASE_STUDY_COST_PER_CALL)} per call. At that price you would ` +
      (left >= 0
        ? `keep about ${money(left)} from each call.`
        : `lose about ${money(-left)} on each call, so longer trips or more booked calls should come first.`);
  };
  ['calcFare', 'calcBooked', 'calcMargin'].forEach((id) => $(id).addEventListener('input', update));
  update();
})();
