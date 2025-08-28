document.addEventListener('DOMContentLoaded', () => {
    const inputValue = document.getElementById('inputValue');
    const fromUnit = document.getElementById('fromUnit');
    const toUnit = document.getElementById('toUnit');
    const convertBtn = document.getElementById('convertBtn');
    const clearBtn = document.getElementById('clearBtn');
    const resultText = document.getElementById('resultText');
    const resultBox = document.getElementById('resultBox');

    // Temperature conversion logic
    const convertTemperature = (value, from, to) => {
        if (from === to) {
            return value;
        }

        switch (from) {
            case 'celsius':
                if (to === 'fahrenheit') return (value * 9/5) + 32;
                if (to === 'kelvin') return value + 273.15;
                break;
            case 'fahrenheit':
                if (to === 'celsius') return (value - 32) * 5/9;
                if (to === 'kelvin') return (value - 32) * 5/9 + 273.15;
                break;
            case 'kelvin':
                if (to === 'celsius') return value - 273.15;
                if (to === 'fahrenheit') return (value - 273.15) * 9/5 + 32;
                break;
        }
        return null;
    };

    // Event listener for the Convert button
    convertBtn.addEventListener('click', () => {
        const value = parseFloat(inputValue.value);
        const from = fromUnit.value;
        const to = toUnit.value;

        // Error handling
        if (isNaN(value)) {
            resultText.textContent = "Please enter a valid number.";
            resultBox.classList.remove('bg-gray-50');
            resultBox.classList.add('bg-red-100', 'text-red-800');
            return;
        }

        if (from === to) {
            resultText.textContent = "Units must be different.";
            resultBox.classList.remove('bg-gray-50');
            resultBox.classList.add('bg-yellow-100', 'text-yellow-800');
            return;
        }
        
        // Reset styles and perform conversion
        resultBox.classList.remove('bg-red-100', 'text-red-800', 'bg-yellow-100', 'text-yellow-800');
        resultBox.classList.add('bg-gray-50');
        
        const convertedValue = convertTemperature(value, from, to);
        resultText.textContent = `${convertedValue.toFixed(2)} ${to.charAt(0).toUpperCase() + to.slice(1)}`;
    });

    // Event listener for the Clear button
    clearBtn.addEventListener('click', () => {
        inputValue.value = '';
        resultText.textContent = 'Enter a value to convert';
        resultBox.classList.remove('bg-red-100', 'text-red-800', 'bg-yellow-100', 'text-yellow-800');
        resultBox.classList.add('bg-gray-50');
    });
});