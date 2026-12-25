const convertToCelsius = function(tempCelsius) {
  let convertedC = (tempCelsius - 32) / 1.8;

  let roundedConvertedC = Math.round(convertedC * 10) / 10;

  return roundedConvertedC;
};

const convertToFahrenheit = function(tempFahrenheit) {
let convertedF = (tempFahrenheit * 1.8) + 32;

let roundedConvertedF = Math.round(convertedF * 10) / 10;

return roundedConvertedF;

};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
