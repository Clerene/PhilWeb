<?php

namespace App\Repositories;

use App\Models\Interest;

class InterestRepository extends BaseRepository
{
    public function __construct(Interest $model)
    {
        parent::__construct($model);
    }

    public function checkInterestExists($userId, $data)
    {
        return $this->model
            ->where('userId', $userId)
            ->where('interest', $data['interest'])
            ->exists();
    }

    public function getInterestsByUserId($userId)
    {
        return $this->model->where('userId', $userId)->get();
    }

    public function deleteInterest($userId, $interestId)
    {
        return $this->model->where('userId', $userId)->where('id', $interestId)->delete();
    }
}
