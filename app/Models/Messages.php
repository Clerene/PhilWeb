<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Messages extends Model
{
    public $timestamps = false;

    protected $table = 'messages';
    protected $primaryKey = 'id';

    protected $fillable = [
        'receiver',
        'sender',
        'created_at',
        'message',
    ];
}