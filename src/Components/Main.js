import Index from '../Pages/Index';
import Show from '../Pages/Show';
import { Routes, Route } from 'react-router-dom';

function Main (props) {
    return(
        <main>
            <Routes>
                <Route path='/' element={<Index />} />
                <Route path='/People/:id' element={<Show />} />
            </Routes>
        </main>
    )
};

export default Main;