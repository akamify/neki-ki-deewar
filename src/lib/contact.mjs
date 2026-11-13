export const contact = { email: 'abgss101@gmail.com', phone: '+91 80521 95204', phoneHref: 'tel:+918052195204', whatsapp: 'https://wa.me/918052195204' };
export const interests = ['Donation Collection', 'Sorting & Packing', 'Distribution Support', 'Community Awareness'];
export function volunteerDraft(values) {
  const name = String(values.name || '').trim();
  const city = String(values.city || '').trim();
  const interest = String(values.interest || '');
  if (name.length < 2 || name.length > 80 || city.length < 2 || city.length > 120 || /[\r\n\x00-\x1f]/.test(name + city) || !interests.includes(interest)) throw new Error('कृपया अपना नाम, शहर और सहयोग का प्रकार सही भरें।');
  return `${contact.whatsapp}?text=${encodeURIComponent(`नमस्ते ABGSS, मैं नेकी की दीवार से जुड़ना चाहता/चाहती हूँ।\nनाम: ${name}\nशहर: ${city}\nसहयोग: ${interest}`)}`;
}
