import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <header>
            <nav class="bg-neutral-900 fixed w-full z-20 top-0 start-0 border-b border-default">
                <div class="max-w-7xl flex flex-wrap items-center justify-between mx-auto p-4">
                    <h1 className="logo text-neutral-50">
                        <Link to={"/"}>JobSeekers</Link>
                    </h1>
                    <div class="hidden w-full md:block md:w-auto" id="navbar-default">
                        <ul class="font-medium text-neutral-50 flex flex-col p-4 md:p-0 mt-4 border border-default rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-neutral-primary">
                            <li>
                                <Link className="block py-2 px-3 text-heading bg-brand rounded md:bg-transparent md:text-fg-brand md:p-0" to={'/'} > Home </Link>
                            </li>
                            <li>
                                <Link className='block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent' to={'/Jobs'}>Jobs</Link>
                            </li>
                            <li>
                                <Link className='block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent' to={'/Login'}> LogIn</Link>
                            </li>
                            <li>
                                <Link className='block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent' to={'/register'} >SignUp</Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

        </header>
    )
}

export default Navbar