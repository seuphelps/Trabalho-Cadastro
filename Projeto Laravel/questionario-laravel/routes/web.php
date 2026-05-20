<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\QuestionarioController;

Route::get('/questionarios', [QuestionarioController::class, 'index']);
Route::get('/questionarios/criar', [QuestionarioController::class, 'create']);
Route::post('/questionarios', [QuestionarioController::class, 'store']);
