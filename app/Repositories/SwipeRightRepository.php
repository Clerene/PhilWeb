<?php

namespace App\Repositories;
use App\Models\SwipeRight;

class SwipeRightRepository extends BaseRepository
{
    public function __construct(SwipeRight $model)
    {
        parent::__construct($model);
    }
}

