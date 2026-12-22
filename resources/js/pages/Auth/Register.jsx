import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AuthCard from '../../components/AuthCard';
import { AuthLayout } from '../../layouts/StorefrontLayout';

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (event) => {
        event.preventDefault();
        post('/register');
    };

    return (
        <>
            <Head title="Register" />
            <AuthCard
                eyebrow="Account"
                title="Register"
                copy="Create an account to shop and keep your details in one place."
            >
                <form className="storefront-auth__form" onSubmit={submit}>
                    <label htmlFor="name">Name</label>
                    <input
                        id="name"
                        type="text"
                        name="name"
                        value={data.name}
                        autoComplete="name"
                        autoFocus
                        onChange={(event) => setData('name', event.target.value)}
                    />
                    {errors.name && <p className="storefront-auth__error">{errors.name}</p>}

                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        autoComplete="username"
                        onChange={(event) => setData('email', event.target.value)}
                    />
                    {errors.email && <p className="storefront-auth__error">{errors.email}</p>}

                    <label htmlFor="password">Password</label>
                    <div className="storefront-auth__password">
                        <input
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            value={data.password}
                            autoComplete="new-password"
                            onChange={(event) => setData('password', event.target.value)}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword((visible) => !visible)}
                        >
                            {showPassword ? 'Hide' : 'Show'}
                        </button>
                    </div>
                    {errors.password && <p className="storefront-auth__error">{errors.password}</p>}

                    <label htmlFor="password_confirmation">Confirm password</label>
                    <input
                        id="password_confirmation"
                        type={showPassword ? 'text' : 'password'}
                        name="password_confirmation"
                        value={data.password_confirmation}
                        autoComplete="new-password"
                        onChange={(event) => setData('password_confirmation', event.target.value)}
                    />
                    {errors.password_confirmation && (
                        <p className="storefront-auth__error">{errors.password_confirmation}</p>
                    )}

                    <button className="storefront-auth__submit btn-hover" type="submit" disabled={processing}>
                        {processing ? 'Creating account…' : 'Register'}
                    </button>
                </form>

                <p className="storefront-auth__switch">
                    Already have an account? <Link href="/login">Login</Link>
                </p>
            </AuthCard>
        </>
    );
}

Register.layout = AuthLayout;
