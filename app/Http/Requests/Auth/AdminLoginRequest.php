<?php

namespace App\Http\Requests\Auth;

use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;

class AdminLoginRequest extends LoginRequest
{
    /**
     * Attempt to authenticate an admin account.
     *
     * @throws ValidationException
     */
    public function authenticate(): void
    {
        parent::authenticate();

        if (! Auth::user()?->hasRole(config('roles.admin'))) {
            Auth::logout();

            throw ValidationException::withMessages([
                'email' => 'Only admin accounts can sign in here.',
            ]);
        }
    }
}
