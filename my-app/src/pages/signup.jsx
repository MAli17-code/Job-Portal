
import { useState } from "react";
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import Navbar from "./header";


function Signup() {

    const [name, setName] = useState();
    const [email, setEmail] = useState();
    const [password, setPassword] = useState();
    const [role, setRole] = useState("JobSeeker" || "Employer")

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post('http://localhost:2030/register', { name, email, password, role })
            .then(result => {
                navigate("/login");
                console.log("Sign-Up Successful:", result);
            })
            .catch(err => {
                console.log(err);
            });
    };
    return (
        <>
            {/* <header className="mb-4">
                <Navbar />
            </header> */}
            <main className="mt-4">
                <Navbar/>
                <article>
                    <div className="min-h-screen flex items-center justify-center bg-neutral-secondary-soft">
                        <div className="w-full max-w-md bg-white border border-default-medium rounded-2xl shadow-2xl p-4">
                            <form onSubmit={handleSubmit} >
                                <h5 class="text-xl text-center font-semibold text-heading mb-6">
                                    Sign up to our platform
                                </h5>
                                <div class="mb-4">
                                    <label for="name" class="block mb-2.5 text-sm font-medium text-heading">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        class="rounded-3xl bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                                        placeholder="John Doe"
                                        required
                                        onClick={(e) => setName(e.target.value)}
                                    />
                                </div>

                                <div class="mb-4">
                                    <label for="email" class="block mb-2.5 text-sm font-medium text-heading">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        class="rounded-3xl bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                                        placeholder="example@company.com"
                                        required
                                        onClick={(e) => setEmail(e.target.value)}
                                    />
                                </div>

                                <div class="mb-4">
                                    <label for="password" class="block mb-2.5 text-sm font-medium text-heading">
                                        Your password
                                    </label>
                                    <input
                                        type="password"
                                        id="password"
                                        class="rounded-3xl bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                                        placeholder="•••••••••"
                                        required
                                        onClick={(e) => setPassword(e.target.value)}
                                    />
                                </div>

                                <div class="mb-6">
                                    <div class="flex gap-4 text-sm text-heading">
                                        <label class="flex items-center gap-2" for="role">Role</label>
                                        <input type="radio" id="role" name="role" value={"JobSeeker"} required onClick={(e) => setRole(e.target.value)} />
                                        Job Seeker
                                        <input type="radio" id="role" name="role" value={"Employer"} required onClick={(e) => setRole(e.target.value)} />
                                        Employer
                                    </div>
                                </div>
                                <button type="submit" class="cursor-pointer bg-brand box-border border  rounded-3xl hover:border-transparent hover:bg-black hover:text-amber-50 focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none w-full mb-3" >Register </button>
                            </form>
                        </div>
                    </div>
                </article>
            </main>
        </>
    )
}

export default Signup;
