<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;
use App\Http\Controllers\MessageController;


//Public routes
Route::get('/login', function () {
    return view('index');
})->name('login');
Route::post('/login-user', [UserController::class, 'login'])->middleware('throttle:5,1');
Route::post('/logout-user', [UserController::class, 'logout']);
Route::post('/register-user', [UserController::class, 'registerUser'])->middleware('throttle:5,1');
Route::post('/check-email', [UserController::class, 'checkEmail']);
Route::put('/update-password', [UserController::class, 'ProcessForgotPassword'])->middleware('throttle:20,1');
//Protected routes
Route::middleware('auth')->group(function () {
    Route::get('/bio', [UserController::class, 'getBio']);
    Route::get('/interest', [UserController::class, 'getInterests']);

    Route::post('/add-bio', [UserController::class, 'addBio']);
    Route::post('/add-interest', [UserController::class, 'addInterest'])->middleware('throttle:20,1');;
    Route::delete('/delete-interest/{id}', [UserController::class, 'deleteInterest'])->middleware('throttle:20,1');

    Route::post('/storeImage', [UserController::class, 'storeImage'])->middleware('throttle:20,1');;
    Route::get('/profileData', [UserController::class, 'showProfile']);

    Route::put('update-bio', [UserController::class, 'editBio'])->middleware('throttle:20,1');

    Route::get('get-users', [UserController::class, 'getAllData']);

    Route::post('/swipe-right', [UserController::class, 'swipeRight']);
    Route::post('/swipe-left', [UserController::class, 'swipeLeft']);

    Route::get('/get-swipe-right-users', [UserController::class, 'getAllWithTheUserSwipeRight']);

    Route::get('/messages/{userId}', [MessageController::class, 'getMessages']);
    Route::post('/messages/send', [MessageController::class, 'sendMessage']);

    Route::get('/auth-user', [UserController::class, 'authData']);
});
    Route::view('/{any}', 'index')->where('any', '.*');
