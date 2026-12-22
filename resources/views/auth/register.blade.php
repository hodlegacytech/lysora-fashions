<x-guest-layout>
    <div class="portal-card__intro">
        <h2>Create account</h2>
        <p>Register to open the admin control panel.</p>
    </div>

    <form method="POST" action="{{ route('register') }}">
        @csrf

        <div class="portal-field">
            <label for="name">{{ __('Name') }}</label>
            <input
                id="name"
                type="text"
                name="name"
                value="{{ old('name') }}"
                autocomplete="name"
                autofocus
                required
            >
            @if ($errors->has('name'))
                <p class="portal-error">{{ $errors->first('name') }}</p>
            @endif
        </div>

        <div class="portal-field">
            <label for="email">{{ __('Email') }}</label>
            <input
                id="email"
                type="email"
                name="email"
                value="{{ old('email') }}"
                autocomplete="username"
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
                {{ __('Already registered?') }}
            </a>
        </div>

        <button type="submit" class="portal-btn">
            {{ __('Register') }}
        </button>
    </form>
</x-guest-layout>
