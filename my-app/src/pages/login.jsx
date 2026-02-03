// Import necessary hooks and libraries
import { useState } from "react";  // 'useState' is used to manage state in functional components
import { useNavigate, Link } from "react-router-dom";  // 'useNavigate' is used for navigating between routes
import axios from 'axios';  // Axios is a library for making HTTP requests
import Navbar from "./header";

// The Login component to handle user authentication
function Login() {
    const [email, setEmail] = useState();
    const [password, setPassword] = useState();
    const navigate = useNavigate();


    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post('http://localhost:2030/Login', { email, password })
            .then(result => {
                if (result.status === 200) {
                    navigate("/home");
                    console.log("LogIn successfull")
                }
                console.log(result);
            })
            .catch(err => {
                console
            });
    };

    return (
        <>
            <header>
                <Navbar />
            </header>
            <main>

                <article>
                    <div className="min-h-screen flex items-center justify-center bg-neutral-secondary-soft">
                        <div className="w-full max-w-md bg-white border border-default-medium rounded-2xl shadow-2xl p-8">
                            <form onSubmit={handleSubmit}>
                                <div class="mb-6">
                                    <label for="email" class="block mb-2.5 text-sm font-medium text-heading">
                                        Email address
                                    </label>
                                    <input type="email" id="email" class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="john.doe@company.com" required onClick={(e) => { setEmail(e.target.value) }} />
                                </div>

                                <div class="mb-6">
                                    <label for="password" class="block mb-2.5 text-sm font-medium text-heading">
                                        Password
                                    </label>
                                    <input type="password"
                                        id="password"
                                        class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                                        placeholder="•••••••••"
                                        required
                                        onClick={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                                <button type="submit" class="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none w-full">Submit</button>
                            </form>
                        </div>
                    </div>
                </article>
            </main>
        </>
    );
}
export default Login;
