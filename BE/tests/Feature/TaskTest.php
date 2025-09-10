<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
use App\Models\Task;
use App\Models\User;

class TaskTest extends TestCase
{
    use RefreshDatabase;

    public function test_example(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
    }

    public function test_create_task()
{
    $user = User::factory()->create();

    $task = Task::create([
        'user_id' => $user->id,
        'title' => 'My First Task',
        'description' => 'Learn Laravel',
    ]);

    $this->assertDatabaseHas('tasks', [
        'title' => 'My First Task',
        'status' => 'pending',
    ]);

    // Refresh the model from DB
    $task->refresh();

    $this->assertEquals('pending', $task->status);
}

}
