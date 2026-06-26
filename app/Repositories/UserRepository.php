<?php

namespace App\Repositories;

use App\Models\Account;

class UserRepository extends BaseRepository
{
    public function __construct(Account $model)
    {
        parent::__construct($model);
    }

    public function findByEmail($email)
    {
        return $this->model->where('email', $email)->first();
    }

    public function getProfile($userId)
    {
        return $this->model->where('id', $userId)->first();
    }

    public function updateDetailsImage($userId, $image)
    {
        return $this->model->where('id', $userId)
            ->update(['image' => $image]);
    }

    public function getAllWithRelations($userId)
    {
        $gender = $this->model->where('id', $userId)->value('gender');

        return $this->model->with(['bio', 'interests'])
            ->where('id', '!=', $userId)
            ->where('gender', '!=', $gender)
            ->whereHas('bio')
            ->whereHas('interests')
            ->whereDoesntHave('swipeRight', function ($q) use ($userId) {
                $q->where('user1', $userId);
            })
            ->whereDoesntHave('swipeLeft', function ($q) use ($userId) {
                $q->where('user1', $userId);
            })
            ->get();
    }

    public function getAllWithTheUserSwipeRight($userId)
    {
        return $this->model->whereHas('swipeRight', function ($q) use ($userId) {
            $q->where('user1', $userId)
                ->whereIn('user2', function ($sub) use ($userId) {
                    $sub->select('user1')
                        ->from('swiperight')
                        ->where('user2', $userId);
                });
        })->get();
    }

    public function getAuthUserData($userId)
    {
        return $this->model->with(['bio', 'interests'])
            ->where('id', $userId)
            ->first();
    }

    public function checkEmailExists($email)
    {
        return $this->model->where('email', $email)->exists();
    }

    public function updateUserPassword($email, $password)
    {
        return $this->model->where('email', $email)
            ->update(['password' => $password]);
    }
}
