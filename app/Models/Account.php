<?php
namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use App\Models\Bio;
use App\Models\Interest;
use App\Models\SwipeRight;
use App\Models\SwipeLeft;   
use App\Models\Messages;

class Account extends Authenticatable
{
    public $timestamps = false;
    protected $table = 'accounts';
    protected $primaryKey = 'id';

    protected $fillable = [
        'email',
        'username',
        'password',
        'gender',
        'created_at',
        'image',
    ];


public function bio()
{
    return $this->hasOne(Bio::class, 'userId', 'id');
}

public function interests()
{
    return $this->hasMany(Interest::class, 'userId', 'id');
}

public function swipeRight()
{
    return $this->hasMany(SwipeRight::class, 'user2', 'id');
}

public function swipeLeft()
{
    return $this->hasMany(SwipeLeft::class, 'user2', 'id');
}

public function sentMessages()
{
    return $this->hasMany(Messages::class, 'sender', 'id');
}

public function receivedMessages()
{
    return $this->hasMany(Messages::class, 'receiver', 'id');
}
}
