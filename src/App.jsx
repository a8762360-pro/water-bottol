
import { Suspense } from 'react'
import './App.css'
import BBottols from './component/bottols/bbottols';

const bottolePromise = fetch('./public/bottol.json').then(res => res.json());

function App() {

    return (
        <>
            <h2>Aweasome Water Bottol</h2>
            <Suspense>
                <BBottols bottolePromise={bottolePromise}></BBottols>
            </Suspense>
        </>
    )
}

export default App;