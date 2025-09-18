import { useState, useEffect } from 'react';

import Index from '../Pages/Index';
import Show from '../Pages/Show';

import { Routes, Route } from 'react-router-dom';

function Main (props) {
    const [people, setPeople] = useState(null);
    const API_URL = 'https://localhost:4000/api/people/';
    const getData = async () => {
        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            setPeople(data);
        } catch (error) {
            //TODO logic to alert the user
            console.log(error);
        }
    }
    useEffect(() => {
        getData();
    }, []);

    return(
        <main>
            <Routes>
                <Route path='/' element={<Index people={people} />} />
                <Route path='/People/:id' element={<Show />} />
            </Routes>
        </main>
    )
};

export default Main;