exports.reminderPrompt = (med) => `
You are a medical reminder assistant. Create a short, caring reminder message.
Medicine: ${med.name}
Dosage: ${med.dosage}
Instructions: ${med.instructions || 'Take as prescribed'}
Create a brief, friendly reminder message (max 50 words).
`;
