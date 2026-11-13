'use client';

import { useState } from 'react';
import { contact, interests, volunteerDraft } from '../lib/contact.mjs';

export default function VolunteerForm() {
  const [message, setMessage] = useState('');
  function submit(event) {
    event.preventDefault();
    try {
      const url = volunteerDraft(Object.fromEntries(new FormData(event.currentTarget)));
      window.location.assign(url);
      setMessage('WhatsApp में संदेश जाँचकर Send दबाएँ। यहाँ जानकारी store नहीं हुई है।');
    } catch (error) { setMessage(error.message); }
  }
  return <div className="donate-panel">
    <div className="micro">VOLUNTEER INTEREST FORM</div>
    <h3>हमसे जुड़ें</h3>
    <form id="volForm" onSubmit={submit}>
      <label htmlFor="vol-name">Full Name</label>
      <input id="vol-name" className="field" name="name" autoComplete="name" minLength={2} maxLength={80} required placeholder="Full Name" />
      <label htmlFor="vol-city">City / Location</label>
      <input id="vol-city" className="field" name="city" autoComplete="address-level2" minLength={2} maxLength={120} required placeholder="City / Location" />
      <label htmlFor="vol-interest">I would like to help with...</label>
      <select id="vol-interest" className="field" name="interest" required defaultValue="">
        <option value="">I would like to help with...</option>
        {interests.map(interest => <option key={interest}>{interest}</option>)}
      </select>
      <p className="note">यह नाम, शहर और रुचि का WhatsApp draft खोलेगा। ABGSS को भेजने के लिए WhatsApp में Send दबाएँ। वेबसाइट यह जानकारी store नहीं करती।</p>
      <button className="btn full-width" type="submit">Continue on WhatsApp ↗</button>
    </form>
    <p className="note">WhatsApp नहीं है? <a href={`mailto:${contact.email}`}>{contact.email}</a> या <a href={contact.phoneHref}>{contact.phone}</a> पर संपर्क करें।</p>
    <p className="form-status" role="status" aria-live="polite">{message}</p>
  </div>;
}
