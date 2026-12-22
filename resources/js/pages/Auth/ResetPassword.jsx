import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AuthCard from '../../components/AuthCard';
import { AuthLayout } from '../../layouts/StorefrontLayout';

export default function ResetPassword({ token, email }) {
    const [showPassword, setShowPassword] = useState(false);
    const { data, setData, post, processing, errors } = useForm({
        token: token || '',
        email: email || '',
        password: '',
        password_confirmation: '',
    });

    const submit = (event) => {
        event.preventDefault();
        post('/reset-password');
    };

    return (
        <>
            <Head title="Reset password" />
            <AuthCard
                eyebrow="Account"
                title="Reset password"
                copy="Choose a new password for your Lysora account."
            >
                <form className="storefront-auth__form" onSubmit={submit}>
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
                            autoFocus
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

                    <button className="storefront-auth__submit btn-hover" type="submit" disabled={processing}>
                        {processing ? 'Saving…' : 'Reset password'}
                    </button>
                </form>

                <p className="storefront-auth__switch">
                    <Link href="/login">Back to login</Link>
                </p>
            </AuthCard>
        </>
    );
}

ResetPassword.layout = AuthLayout;
