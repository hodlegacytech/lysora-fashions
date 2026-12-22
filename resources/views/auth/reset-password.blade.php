<x-guest-layout>
    <div class="portal-card__intro">
        <h2>Reset password</h2>
        <p>Choose a new password for your portal account.</p>
    </div>

    <form method="POST" action="{{ route('password.store') }}">
        @csrf

        <input type="hidden" name="token" value="{{ $request->route('token') }}">

        <div class="portal-field">
            <label for="email">{{ __('Email') }}</label>
            <input
                id="email"
                type="email"
                name="email"
                value="{{ old('email', $request->email) }}"
                autocomplete="username"
                autofocus
                required
            >
            @if ($errors->has('email'))
                <p class="portal-error">{{ $errors->first('email') }}</p>
            @endif
        </div>

        <div class="portal-field">
            <label for="password">{{ __('Password') }}</label>
            <input
                id="password"
                type="password"
                name="password"
                autocomplete="new-password"
                required
            >
            @if ($errors->has('password'))
                <p class="portal-error">{{ $errors->first('password') }}</p>
            @endif
        </div>

        <div class="portal-field">
            <label for="password_confirmation">{{ __('Confirm Password') }}</label>
            <input
                id="password_confirmation"
                type="password"
                name="password_confirmation"
                autocomplete="new-password"
                required
            >
            @if ($errors->has('password_confirmation'))
                <p class="portal-error">{{ $errors->first('password_confirmation') }}</p>
            @endif
        </div>

        <div class="portal-row">
            <a class="portal-link" href="{{ route('login') }}">
                {{ __('Back to login') }}
            </a>
        </div>

        <button type="submit" class="portal-btn">
            {{ __('Reset Password') }}
        </button>
    </form>
</x-guest-layout>
