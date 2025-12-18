import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Modal from './Modal';

// Mock dependencies
// Note: We need a modal-root in the document for the portal to work
describe('Modal Component Focus Management', () => {
  let modalRoot;

  beforeEach(() => {
    // Create modal-root
    modalRoot = document.createElement('div');
    modalRoot.setAttribute('id', 'modal-root');
    document.body.appendChild(modalRoot);
  });

  afterEach(() => {
    // Clean up
    if (modalRoot && modalRoot.parentNode) {
      document.body.removeChild(modalRoot);
    }
  });

  test('should focus the first interactive element when opened', async () => {
    const handleClose = jest.fn();
    render(
      <Modal isOpen={true} onClose={handleClose} title="Test Modal">
        <input type="text" placeholder="First Input" />
        <button>Action</button>
      </Modal>
    );

    // The first interactive element is the close button in the header
    const closeButton = screen.getByLabelText('Fechar');

    // Wait for focus to change (it happens in a setTimeout(..., 0))
    await new Promise(resolve => setTimeout(resolve, 0));

    expect(closeButton).toHaveFocus();
  });

  test('should trap focus inside the modal', async () => {
    const handleClose = jest.fn();
    render(
      <Modal isOpen={true} onClose={handleClose} title="Test Modal">
        <input type="text" placeholder="First Input" />
        <button>Action</button>
      </Modal>
    );

    const firstInput = screen.getByPlaceholderText('First Input');
    const actionButton = screen.getByText('Action');
    const closeButton = screen.getByLabelText('Fechar');

    // Assume focus starts at first input (as per previous test)
    closeButton.focus();

    // Tab -> First Input
    await userEvent.tab();
    expect(firstInput).toHaveFocus();

    // Tab -> Action Button
    await userEvent.tab();
    expect(actionButton).toHaveFocus();

    // Tab -> Loop back to Close Button
    await userEvent.tab();
    expect(closeButton).toHaveFocus();

    // Shift+Tab -> Loop back to Action Button
    await userEvent.tab({ shift: true });
    expect(actionButton).toHaveFocus();
  });

  test('should restore focus to the previously focused element on close', () => {
    const handleClose = jest.fn();

    // Create a wrapper component to handle state
    const Wrapper = () => {
      const [isOpen, setIsOpen] = React.useState(false);
      return (
        <div>
          <button onClick={() => setIsOpen(true)}>Open Modal</button>
          <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Test Modal">
            <button onClick={() => setIsOpen(false)}>Close</button>
          </Modal>
        </div>
      );
    };

    render(<Wrapper />);

    const triggerButton = screen.getByText('Open Modal');
    triggerButton.focus();
    expect(triggerButton).toHaveFocus();

    // Open modal via click (which triggers focus change naturally) or just enter
    // Here we just set state, but we want to simulate the flow.
    userEvent.click(triggerButton);

    // Modal opens. Focus should move inside (tested above).
    // Close modal.
    const closeButton = screen.getByLabelText('Fechar'); // Close button from Modal header
    userEvent.click(closeButton);

    // Focus should return to trigger
    expect(triggerButton).toHaveFocus();
  });
});
