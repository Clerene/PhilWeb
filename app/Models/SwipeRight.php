<?php
namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;

class SwipeRight extends Authenticatable
{
    public $timestamps = false;
    protected $table = 'swiperight';
    protected $primaryKey = 'id';

    protected $fillable = [
        'user1',
        'user2',
        'created_at',
    ];
}