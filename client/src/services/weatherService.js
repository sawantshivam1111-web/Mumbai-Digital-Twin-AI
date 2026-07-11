const LAT = 19.0760;
const LON = 72.8777;

export async function getMumbaiWeather() {

  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current=temperature_2m,relative_humidity_2m,rain,wind_speed_10m`
  );

  const data = await response.json();

  return data.current;
}