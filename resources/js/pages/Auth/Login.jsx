import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AuthCard from '../../components/AuthCard';
import { AuthLayout } from '../../layouts/StorefrontLayout';

export default function Login({ status }) {
    const [showPassword, setShowPassword] = useState(false);
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (event) => {
        event.preventDefault();
        post('/login');
    };

    return (
        <>
            <Head title="Login" />
            <AuthCard
                eyebrow="Account"
                title="Login"
                copy="Sign in to view your Lysora account."
            >
                {status && <p className="storefront-auth__status">{status}</p>}

                <form className="storefront-auth__form" onSubmit={submit}>
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        autoComplete="username"
                        autoFocus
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
                            autoComplete="current-password"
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

                    <div className="storefront-auth__row">
                        <label className="storefront-auth__check">
                            <input
                                type="checkbox"
                                checked={data.remember}
                                onChange={(event) => setData('remember', event.target.checked)}
                            />
                            Remember me
                        </label>
                        <Link href="/forgot-password">Forgot password?</Link>
                    </div>

                    <button className="storefront-auth__submit btn-hover" type="submit" disabled={processing}>
                        {processing ? 'Signing in…' : 'Login'}
                    </button>
                </form>

                <p className="storefront-auth__switch">
                    New to Lysora? <Link href="/register">Create an account</Link>
                </p>
            </AuthCard>
        </>
    );
}

Login.layout = AuthLayout;
