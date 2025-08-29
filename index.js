
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const Name = 'sailee allyadwar';
const Email = 'saileeallyadwar51@gmail.com';
const Reg_no = '22BCE5211';

function isNumber(str) {
    return !isNaN(str) && !isNaN(parseFloat(str));
}

function isAlphabet(char) {
    return /^[a-zA-Z]$/.test(char);
}

function isSpecialCharacter(char) {
    return /^[^a-zA-Z0-9]$/.test(char) && char.length === 1;
}

function processData(data) {
    const oddNumbers = [];
    const evenNumbers = [];
    const alphabets = [];
    const specialCharacters = [];
    let sum = 0;
    const alphaChars = [];

    data.forEach(item => {
        const str = String(item);
        
        if (isNumber(str)) {
            const num = parseFloat(str);
            sum += num;
            
            if (num % 2 === 0) {
                evenNumbers.push(str);
            } else {
                oddNumbers.push(str);
            }
        } 
        else if (isAlphabet(str)) {
            alphabets.push(str.toUpperCase());
            alphaChars.push(str);
        }
        else if (isSpecialCharacter(str)) {
            specialCharacters.push(str);
        }
        else if (/^[a-zA-Z]+$/.test(str)) {
            alphabets.push(str.toUpperCase());
            alphaChars.push(...str.split(''));
        }
    });

    let concatString = '';
    const reversedAlpha = alphaChars.reverse();
    for (let i = 0; i < reversedAlpha.length; i++) {
        if (i % 2 === 0) {
            concatString += reversedAlpha[i].toUpperCase();
        } else {
            concatString += reversedAlpha[i].toLowerCase();
        }
    }

    return {
        odd_numbers: oddNumbers,
        even_numbers: evenNumbers,
        alphabets: alphabets,
        special_characters: specialCharacters,
        sum: sum.toString(),
        concat_string: concatString
    };
}

function generateUserId() {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    return `${Name.toLowerCase().replace(/\s+/g, '_')}_${day}${month}${year}`;
}

app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;

        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                error: "Invalid input. 'data' must be an array."
            });
        }

        const processedData = processData(data);

        const response = {
            is_success: true,
            user_id: generateUserId(),
            email: Email,
            roll_number: Reg_no,
            ...processedData
        };
        res.setHeader('Content-Type', 'application/json');
        res.status(200).send(JSON.stringify(response, null, 2));

    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({
            is_success: false,
            error: "Internal server error"
        });
    }
});

app.get('/bfhl', (req, res) => {
    res.status(200).json({
        operation_code: 1,
        message: "API is running. Use POST method with data array."
    });
});

app.get('/', (req, res) => {
    res.status(200).json({ 
        message: 'BFHL API is running',
        status: 'OK'
    });
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        is_success: false,
        error: 'Something went wrong!'
    });
});

app.use('*', (req, res) => {
    res.status(404).json({
        is_success: false,
        error: 'Endpoint not found'
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

module.exports = app;