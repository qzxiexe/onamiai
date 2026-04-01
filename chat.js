export default async function handler(req, res) {
  const { message } = JSON.parse(req.body);

  res.json({ reply: "You said: " + message });
}