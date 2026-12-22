import { Head, Link, useForm } from '@inertiajs/react';
import AuthCard from '../../components/AuthCard';
import { AuthLayout } from '../../layouts/StorefrontLayout';

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = (event) => {
        event.preventDefault();
        post('/forgot-password');
    };

    return (
        <>
            <Head title="Forgot password" />
            <AuthCard
                eyebrow="Account"
                title="Forgot password"
                copy="Enter your email and we will send a link so you can choose a new password."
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

                    <button className="storefront-auth__submit btn-hover" type="submit" disabled={processing}>
                        {processing ? 'Sending…' : 'Email reset link'}
                    </button>
                </form>

                <p className="storefront-auth__switch">
                    Remembered it? <Link href="/login">Back to login</Link>
                </p>
            </AuthCard>
        </>
    );
}

ForgotPassword.layout = AuthLayout;
