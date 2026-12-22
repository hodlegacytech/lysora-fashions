<x-guest-layout>
    <div class="portal-card__intro">
        <h2>Verify email</h2>
        <p>Thanks for signing up. Click the link we emailed you, or request another if it has not arrived.</p>
    </div>

    @if (session('status') == 'verification-link-sent')
        <div class="portal-status">
            {{ __('A new verification link has been sent to the email address you provided during registration.') }}
        </div>
    @endif

    <form method="POST" action="{{ route('verification.send') }}">
        @csrf
        <button type="submit" class="portal-btn">
            {{ __('Resend Verification Email') }}
        </button>
    </form>

    <form method="POST" action="{{ route('logout') }}" class="portal-foot">
        @csrf
        <button type="submit" class="portal-btn-ghost">
            {{ __('Log Out') }}
        </button>
    </form>
</x-guest-layout>
