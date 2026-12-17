import React, { use } from 'react';
import { useState } from 'react';
import '../css/Currency.css';
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import axios from 'axios';

let BASE_URL = "https://api.freecurrencyapi.com/v1/latest";

let API_KEY = 'fca_live_qna7O7SoYQqRgcQirhvHL892mnUlbnPQ9IeP3FOO';


function Currency() {
    const [amount, setAmount] = useState(0);
    const [fromCurrency, setFromCurrency] = useState('USD');
    const [toCurrency, setToCurrency] = useState('TRY');
    const [result, setResult] = useState(0);


    const exchange = async () => {
        /* console.log(`Amount: ${amount}, From: ${fromCurrency}, To: ${toCurrency}`);*/

        const response = await axios.get(`${BASE_URL}?apikey=${API_KEY}&base_currency=${fromCurrency}`);
        const result = (response.data.data[toCurrency] * amount).toFixed(2);
        setResult(result);
    }

    return (
        <div className='currency-div'>
            <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#0e0d0d', color: 'white', textAlign: 'center', fontSize: '20px', width: '100%' }}>
                <h3 >DÖVİZ KURU UYGULAMASI</h3>
            </div>

            <div style={{ marginTop: '30px' }}>
                <input type="number" className='amount' value={amount} onChange={(e) => setAmount(e.target.value)}></input>

                <select className='from-currency-option' onChange={(e) => setFromCurrency(e.target.value)}>
                    <option>USD</option>
                    <option>EUR</option>
                    <option>TRY</option>
                </select>
                <FaRegArrowAltCircleRight style={{ fontSize: '24px', marginRight: '10px' }} />

                <select className='to-currency-option' onChange={(e) => setToCurrency(e.target.value)}>
                    <option>TRY</option>
                    <option>EUR</option>
                    <option>USD</option>
                </select>

                <input type="number" className='result' value={result} disabled></input>
            </div>

            <div >
                <button onClick={exchange} className='exchange-button'>Çevir</button>
            </div>
        </div>
    )
}

export default Currency;