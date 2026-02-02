import React from 'react'
import Navbar from './header'


const Home = () => {
    return (
        <>
            <header>
                <Navbar/>
            </header>
            <section>
                <article>
                    <a href="#" className="bg-neutral-primary-soft block max-w-sm p-6 border border-default rounded-base shadow-xs hover:bg-neutral-secondary-medium">
                        <h5 className="mb-3 text-2xl font-semibold tracking-tight text-heading leading-8">Noteworthy technology acquisitions 2021</h5>
                        <p className="text-body">Here are the biggest technology acquisitions of 2025 so far, in reverse chronological order.</p>
                    </a>
                </article>
            </section>
        </>
    )
}

export default Home