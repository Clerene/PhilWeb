<?php

namespace App\Services;

use App\Repositories\UserRepository;
use App\Repositories\InterestRepository;
use App\Repositories\BioRepository;
use App\Repositories\SwipeRightRepository;
use App\Repositories\SwipeLeftRepository;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;

class UserServices
{
    protected $userServices;
    protected $interestServices;
    protected $bioServices;
    protected $swipeLeftRepository;
    protected $swipeRightRepository;


    public function __construct(UserRepository $userServices, InterestRepository $interestServices, BioRepository $bioServices, SwipeLeftRepository $swipeLeftRepository, SwipeRightRepository $swipeRightRepository)
    {
        $this->userServices = $userServices;
        $this->interestServices = $interestServices;
        $this->bioServices = $bioServices;
        $this->swipeLeftRepository = $swipeLeftRepository;
        $this->swipeRightRepository = $swipeRightRepository;
    }

    public function getAllUsers()
    {
        return $this->userServices->all();
    }

    public function getUserById($id)
    {
        return $this->userServices->find($id);
    }

    public function createUser(array $data)
    {
        return $this->userServices->create($data);
    }

    public function updateUser($id, array $data)
    {
        return $this->userServices->update($id, $data);
    }

    public function deleteUser($id)
    {
        return $this->userServices->delete($id);
    }

    public function checkUser(array $credentials)
    {
        $user = $this->userServices->findByEmail($credentials['email']);

        if ($user && Hash::check($credentials['password'], $user->password)) {
            Auth::login($user);
            session()->regenerate();
            return true;
        }
        return false;
    }

    public function logoutUser()
    {
        Auth::logout();
        session()->regenerate();
        return response()->json(['message' => 'Logout successful'], 200);
    }

public function checkInterestExists($userId, $data)
{
    return $this->interestServices->checkInterestExists($userId, $data);
}

public function getBioByUserId($userId)
{
    return $this->bioServices->getBioByUserId($userId);
}

public function getInterestsByUserId($userId)
{
    return $this->interestServices->getInterestsByUserId($userId);
}

    public function createInterest(array $data)
    {
        return $this->interestServices->create($data);
    }

    public function createBio(array $data)
    {
        return $this->bioServices->create($data);
    }

    public function updateToAddImage($userId, $image)
    {
        return $this->userServices->updateDetailsImage($userId, $image);
    }

    public function getUserProfile($userId)
    {
        return $this->userServices->getProfile($userId);
    }

    public function updateBio($userId, $data)
    {
        return $this->bioServices->updateBio($userId, $data);
    }

    public function getAllUsersData($userId)
    {
        return $this->userServices->getAllWithRelations($userId);
    }

    public function swipeRight($data)
    {
        return $this->swipeRightRepository->create($data);
    }



    public function swipeLeft($data)
    {
        return $this->swipeLeftRepository->create($data);
    }

    public function registerUser(array $data)
    {
        return $this->userServices->create($data);
    }

    public function getAllWithTheUserSwipeRight($userId)
    {
        return $this->userServices->getAllWithTheUserSwipeRight($userId);
    }

    public function getAuthUserData($userId){
        return $this->userServices->getAuthUserData($userId);
    }

    public function deleteInterestService($userId, $interestId)
    {
        return $this->interestServices->deleteInterest($userId, $interestId);
    }

    public function checkEmailExists($email)
    {
        return $this->userServices->checkEmailExists($email);
    }

    public function updatePasswordByEmail($email, $password)
    {
        return $this->userServices->updateUserPassword($email, $password);
    }
    
}
