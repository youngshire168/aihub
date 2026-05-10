from playwright.sync_api import sync_playwright
import json

def test_dashboard():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        
        print('Testing admin dashboard access statistics...\n')
        
        # Navigate to admin dashboard
        page.goto('http://localhost:5173/admin')
        page.wait_for_load_state('networkidle')
        
        # Check if login page is shown
        username_input = page.locator('input[type="text"]').first
        if username_input.is_visible():
            print('Login page detected, logging in...')
            username_input.fill('admin')
            page.locator('input[type="password"]').first.fill('admin')
            page.locator('button[type="submit"]').click()
            page.wait_for_timeout(2000)
            page.wait_for_load_state('networkidle')
        
        # Wait for page to fully load
        page.wait_for_timeout(3000)
        
        # Take screenshot
        page.screenshot(path='dashboard-test.png', full_page=True)
        print('Screenshot saved to dashboard-test.png')
        
        # Check for stat cards
        stat_cards = page.locator('.cyber-card').all()
        print(f'\nFound {len(stat_cards)} stat cards on the page')
        
        # Get all text content from stat cards
        for i, card in enumerate(stat_cards):
            card_text = card.text_content()
            print(f'Card {i+1}: {card_text[:100]}...' if len(card_text) > 100 else f'Card {i+1}: {card_text}')
        
        # Check specific stat values
        stat_values = page.locator('.cyber-card .font-cyber.text-3xl').all_text_contents()
        print(f'\nStat card values: {stat_values}')
        
        # Check console errors
        console_errors = []
        def handle_console(msg):
            if msg.type == 'error':
                console_errors.append(msg.text)
        
        page.on('console', handle_console)
        page.wait_for_timeout(2000)
        
        if console_errors:
            print('\nConsole errors found:')
            for error in console_errors:
                print(f'  - {error}')
        else:
            print('\nNo console errors found')
        
        browser.close()
        print('\nTest completed.')

if __name__ == '__main__':
    test_dashboard()
