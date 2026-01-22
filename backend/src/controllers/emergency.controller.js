const { evaluate } = require('../services/emergency.service');

exports.check = async (req, res) => {
  const triggered = await evaluate(req.user.id);
  res.json({ emergency: triggered });
};
