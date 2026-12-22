<x-guest-layout>
    <div class="portal-card__intro">
        <h2>Forgot password</h2>
        <p>Enter your email and we will send a link so you can choose a new password.</p>
    </div>

    @if (session('status'))
        <div class="portal-status">{{ session('status') }}</div>
    @endif

    <form method="POST" action="{{ route('password.email') }}">
        @csrf

        <div class="portal-field">
            <label for="email">{{ __('Email') }}</label>
            <input
                id="email"
                type="email"
                name="email"
                value="{{ old('email') }}"
                autocomplete="username"
                autofocus
                required
            >
            @if ($errors->has('email'))
                <p class="portal-error">{{ $errors->first('email') }}</p>
            @endif
        </div>

        <div class="portal-row">
            <a class="portal-link" href="{{ route('login') }}">
                {{ __('Back to login') }}
            </a>
        </div>

        <button type="submit" class="portal-btn">
            {{ __('Email Password Reset Link') }}
        </button>
    </form>
</x-guest-layout>
