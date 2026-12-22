<x-guest-layout>
    <div class="portal-card__intro">
        <h2>Confirm password</h2>
        <p>This is a secure area. Confirm your password before continuing.</p>
    </div>

    <form method="POST" action="{{ route('password.confirm') }}">
        @csrf

        <div class="portal-field">
            <label for="password">{{ __('Password') }}</label>
            <input
                id="password"
                type="password"
                name="password"
                autocomplete="current-password"
                autofocus
                required
            >
            @if ($errors->has('password'))
                <p class="portal-error">{{ $errors->first('password') }}</p>
            @endif
        </div>

        <button type="submit" class="portal-btn">
            {{ __('Confirm') }}
        </button>
    </form>
</x-guest-layout>
