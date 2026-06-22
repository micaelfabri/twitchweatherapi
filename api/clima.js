const axios = require("axios");

module.exports = async (req, res) => {
  const city = req.query.city;

  if (!city) {
    return res.send("Digite uma cidade! Ex: !clima Belo Horizonte");
  }

  try {
    const { data } = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather",
      {
        params: {
          q: city,
          appid: process.env.OPENWEATHER_KEY,
          units: "metric",
          lang: "pt_br",
        },
      },
    );

    const temp = data.main.temp.toFixed(1);
    const nome = data.name;
    const icon = data.weather[0].icon;

    const emojis = {
      "01": "☀️",
      "02": "⛅",
      "03": "☁️",
      "04": "☁️",
      "09": "🌧️",
      10: "🌦️",
      11: "⛈️",
      13: "❄️",
      50: "🌫️",
    };

    const emoji = emojis[icon.slice(0, 2)] || "🌡️";

    return res.send(`${nome}: ${emoji} ${temp}°C`);
  } catch (e) {
    return res.send("Cidade não encontrada!");
  }
};
