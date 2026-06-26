<?php

namespace App\Http\Controllers;

use App\Services\UserServices;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use App\Models\Account;

class UserController extends Controller
{
    protected $userController;

    public function __construct(UserServices $userController)
    {
        $this->userController = $userController;
    }

    public function index()
    {
        return response()->json($this->userController->getAllUsers());
    }

    public function showProfile()
    {
        $userId = Auth::user()->id;
        $profile = $this->userController->getUserProfile($userId);
        return response()->json(['profile' => $profile]);
    }

    public function store(Request $request)
    {
        return response()->json($this->userController->createUser($request->all()));
    }

    public function update(Request $request, $id)
    {
        return response()->json($this->userController->updateUser($id, $request->all()));
    }

    public function destroy($id)
    {
        return response()->json($this->userController->deleteUser($id));
    }

    public function login(Request $request)
    {
        $credentials = $request->only('email', 'password');


        if (Auth::attempt($credentials)) {
            $user = Auth::user();

            $this->userController->checkUser($credentials);

            return response()->json([
                'message' => 'Login successful',
                'user' => [
                    'id' => $user->id,
                    'username' => $user->username,
                    'email' => $user->email,
                    'gender' => $user->gender,
                ],
                'redirect' => '/app/looking'
            ], 200);
        }
        return response()->json(['message' => 'Invalid credentials'], 401);
    }

    public function logout()
    {
        $this->userController->logoutUser();
        return response()->json(['message' => 'Logout successful', 'redirect' => '/'], 200);
    }

    public function addBio(Request $request)
    {
        $userId = Auth::user()->id;

        $data = [
            'bio' => $request->bio,
            'userId' => $userId,
            'created_at' => now(),
        ];

        $this->userController->createBio($data);

        return response()->json(['message' => 'Bio created successfully']);
    }

    public function addInterest(Request $request)
    {
        $userId = Auth::user()->id;
        $data = [
            'interest' => $request->interest,
            'userId' => $userId,
            'created_at' => now(),
        ];

        $exists = $this->userController->checkInterestExists($userId, $data);

        if ($exists) {
            return response()->json(['message' => 'Interest already exists'], 402);
        }

        $this->userController->createInterest($data);

        return response()->json(['message' => 'Interest created successfully']);
    }

    public function getBio()
    {
        $userId = Auth::user()->id;
        $bio = $this->userController->getBioByUserId($userId);
        return response()->json(['bio' => $bio]);
    }

    public function getInterests()
    {
        $userId = Auth::user()->id;
        $interest = $this->userController->getInterestsByUserId($userId);
        return response()->json(['interest' => $interest]);
    }


    public function storeImage(Request $request)
    {
        $userId = Auth::user()->id;

        if (!$request->hasFile('image')) {
            return response()->json(['error' => 'No file uploaded'], 400);
        }

        $file = $request->file('image');
        $filename = time() . '_' . $file->getClientOriginalName();
        $file->move(public_path('images/pictures'), $filename);

        $image = $filename;

        $user = $this->userController->updateToAddImage($userId, $image);

        if (!$user) {
            return response()->json(['error' => 'Update failed'], 500);
        }

        return response()->json($user, 200);
    }

    public function editBio(Request $request)
    {
        $request->validate([
            'bio' => 'required|string|max:500'
        ]);

        $userId = Auth::id();
        $data = $request->only('bio');

        $updated = $this->userController->updateBio($userId, $data);

        return response()->json([
            'success' => true,
            'updated' => $updated
        ]);
    }
    public function getAllData()
    {
        $userId = Auth::id();

        if (!$userId) {
            return response()->json(['error' => 'Unauthenticated'], 401);
        }

        $users = $this->userController->getAllUsersData($userId);

        return response()->json(['users' => $users], 200);
    }

    public function swipeRight(Request $request)
    {
        $userId = Auth::user()->id;
        $data = [
            'user1' => $userId,
            'user2' => $request->userId,
            'created_at' => now(),
        ];

        $this->userController->swipeRight($data);

        return response()->json(['message' => 'Swipe right successfully']);
    }

    public function swipeLeft(Request $request)
    {
        $userId = Auth::user()->id;
        $data = [
            'user1' => $userId,
            'user2' => $request->userId,
            'created_at' => now(),
        ];
        $this->userController->swipeLeft($data);

        return response()->json(['message' => 'Swipe left successfully']);
    }

    public function registerUser(Request $request)
    {
        $data = $request->all();
        $data['created_at'] = now();
        $data['password'] = bcrypt($data['password']);
        $user = $this->userController->registerUser($data);
        if ($user) {
            return response()->json(['message' => 'Registration successful']);
        } else {
            return response()->json(['message' => 'Registration failed'], 400);
        }
    }

    public function getAllWithTheUserSwipeRight()
    {
        $userId = Auth::id();

        if (!$userId) {
            return response()->json(['error' => 'Unauthenticated'], 401);
        }

        $users = $this->userController->getAllWithTheUserSwipeRight($userId);

        return response()->json(['users' => $users], 200);
    }

    public function authData()
    {
        $userId = Auth::id();

        if (!$userId) {
            return response()->json(['error' => 'Unauthentecated'], 401);
        }

        $user = $this->userController->getAuthUserData($userId);

        return response()->json(['user' => $user], 200);
    }

    public function deleteInterest($id)
    {
        $userId = Auth::id();

        $deleted = $this->userController->deleteInterestService($userId, $id);

        if ($deleted) {
            return response()->json(['message' => 'Interest deleted successfully']);
        } else {
            return response()->json(['message' => 'Failed to delete interest'], 400);
        }
    }

    public function checkEmail(Request $request)
    {
        $email = $request->only('email');
        $exists = $this->userController->checkEmailExists($email);

        return response()->json([
            'exists' => $exists
        ]);
    }

    public function ProcessForgotPassword(Request $request)
    {
        $email = $request->input('email');
        $passowrd = $request->input('password');
        $exists = $this->userController->checkEmailExists($email);

        if (!$exists) {
            return response()->json(['message' => 'Email not found'], 404);
        }

        $password = bcrypt($passowrd);
        
        $updated = $this->userController->updatePasswordByEmail($email, $password);

        return response()->json(['message' => 'Password reset link sent to your email', 'updated' => $updated]);
    }
}
