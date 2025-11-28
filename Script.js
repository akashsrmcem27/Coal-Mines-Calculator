document.getElementById('carbonForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // Fetch input values
    const coalProduction = parseFloat(document.getElementById('coalProduction').value);
    const fuelConsumption = parseFloat(document.getElementById('fuelConsumption').value);
    const electricityConsumption = parseFloat(document.getElementById('electricityConsumption').value);

    // Emission factors (tons CO2e)
    const emissionFactorCoal = 2.86; // tons CO2e per ton of coal
    const emissionFactorFuel = 2.68; // tons CO2e per 1000 liters of fuel
    const emissionFactorElectricity = 0.82; // tons CO2e per 1000 kWh

    // Carbon footprint calculation
    const coalFootprint = coalProduction * emissionFactorCoal;
    const fuelFootprint = (fuelConsumption / 1000) * emissionFactorFuel;
    const electricityFootprint = (electricityConsumption / 1000) * emissionFactorElectricity;
    const totalFootprint = coalFootprint + fuelFootprint + electricityFootprint;

    // Display carbon footprint result
    document.getElementById('carbonFootprintResult').innerHTML = `Total Carbon Footprint: <strong>${totalFootprint.toFixed(2)} tons CO2e</strong>`;

    // Suggest pathways based on total footprint
    let suggestions = '';
    if (totalFootprint > 5000) {
        suggestions = 'Adopt renewable energy, improve fuel efficiency, and consider carbon capture technologies.';
    } else if (totalFootprint > 1000) {
        suggestions = 'Switch to energy-efficient equipment, use cleaner fuels, and consider small-scale renewable energy solutions.';
    } else {
        suggestions = 'Maintain current energy practices, optimize operations, and reduce waste.';
    }

    // Display suggestions
    document.getElementById('neutralitySuggestions').innerHTML = suggestions;
});
