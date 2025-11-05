import { test, expect } from '@playwright/test';
import { login } from '../utils/login_func'; 

test.describe('Todos E2E (UI)', () => {
  const base = 'http://localhost:3000';

  test('Creating a new todo', async ({ page }) => {

    // Creating a to do task
    await login(page, base);
    await page.getByRole('button', { name: /Add a new todo/i }).click()
    await page.fill('input[placeholder="Enter todo title"]', 'My first test todo with playwright');
    await page.keyboard.press('Enter');
    await expect(page.locator('text=My first test todo')).toBeVisible();
    await expect(page.locator('[data-testid="todo-item"] h3', { hasText: 'My first test todo with playwright' })).toBeVisible();

    // Edit to do title
    await page.getByTitle('Edit todo').first().click();
    await page.fill('input[type="text"]', 'Edit todo with playwright')
    await page.keyboard.press('Enter');
    await expect(page.locator('[data-testid="todo-item"] h3', { hasText: 'Edit todo with playwright' })).toBeVisible();

    // Delete task
    const deleteTodo = page.getByText("Edit todo with playwright");
    await deleteTodo.getByRole('button', { name: 'Delete' }).click();
    await expect(deleteTodo).not.toBeVisible();

  });


  test('Marking the task as completed', async ({ page }) => {  
    // Find the todo item with title "My first test todo with playwright"
    const todoItem = page.locator('[data-testid="todo-item"] h3', { hasText: 'My first test todo with playwright'});

    await expect(todoItem).toBeVisible();
    
    // Click on the checkbox button inside that todo
    await todoItem.locator('button').first().click();

    // Verify it is completed and have line through text
    await expect(todoItem.locator('h3')).toHaveClass(/line-through/);

    // Verify background color has class changed to bg-green-50
    await expect(todoItem).toHaveClass(/bg-green-50/);

    // Verify that checkbox icon has changed to checkmark
    await expect(todoItem.locator('svg.lucide-check')).toBeVisible();
  });
});
