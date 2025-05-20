import { Person } from './types/Person';
import { getPersons, addPerson, deletePerson } from './services/personService';
import { Notification, NotificationType } from './components/Notification';
import { Spinner } from './components/Spinner';
import { validateEmail, validateName, validateAge } from './utils/validation';
import packageJson from '../package.json';
import './styles.css';

// Use the default export instead of named export
const version = packageJson.version;

document.addEventListener('DOMContentLoaded', () => {
  // Form elements
  const nameInput = document.getElementById('name') as HTMLInputElement;
  const ageInput = document.getElementById('age') as HTMLInputElement;
  const emailInput = document.getElementById('email') as HTMLInputElement;
  const addPersonBtn = document.getElementById('add-person-btn') as HTMLButtonElement;
  const refreshBtn = document.getElementById('refresh-btn') as HTMLButtonElement;
  const personsContainer = document.getElementById('persons-container') as HTMLDivElement;
  
  // Error message elements
  const nameError = document.getElementById('name-error') as HTMLDivElement;
  const ageError = document.getElementById('age-error') as HTMLDivElement;
  const emailError = document.getElementById('email-error') as HTMLDivElement;
  
  // Add version info to the page
  const headerElement = document.querySelector('.header') as HTMLElement;
  if (headerElement) {
    const versionElement = document.createElement('div');
    versionElement.className = 'version-info';
    versionElement.textContent = `Version: ${version}`;
    headerElement.appendChild(versionElement);
  }
  
  // Load persons on page load
  loadPersons();

  // Add event listeners
  addPersonBtn.addEventListener('click', handleAddPerson);
  refreshBtn.addEventListener('click', loadPersons);
  
  // Add input validation listeners
  nameInput.addEventListener('blur', () => validateField(nameInput, nameError, validateName));
  ageInput.addEventListener('blur', () => {
    const age = parseInt(ageInput.value);
    validateField(ageInput, ageError, () => validateAge(age));
  });
  emailInput.addEventListener('blur', () => validateField(emailInput, emailError, validateEmail));

  function displayApiError(message: string) {
    Notification.error(message);
    
    console.error('API Error:', message);
    
    // If we're getting consistent "Method Not Allowed" errors, 
    // show a more helpful message
    if (message.includes('Method not allowed')) {
      Notification.info('This may indicate that the API server is not running or is not configured correctly. Please check that the API server is running on https://talcrmapp.servehttp.com#/.');
    }
  }

  function loadPersons() {
    Spinner.show();
    
    getPersons()
      .then(response => {
        Spinner.hide();
        
        if (response.success && response.data) {
          renderPersons(response.data);
        } else {
          displayApiError(response.message);
        }
      })
      .catch(error => {
        Spinner.hide();
        displayApiError(error.message);
      });
  }

  function validateField(
    input: HTMLInputElement, 
    errorElement: HTMLDivElement, 
    validationFn: (value: string) => { valid: boolean; message: string }
  ) {
    const result = validationFn(input.value);
    if (!result.valid) {
      input.classList.add('error');
      errorElement.textContent = result.message;
      return false;
    } else {
      input.classList.remove('error');
      errorElement.textContent = '';
      return true;
    }
  }

  async function handleAddPerson() {
    // Validate all fields
    const nameValid = validateField(nameInput, nameError, validateName);
    const ageValid = validateField(ageInput, ageError, () => validateAge(parseInt(ageInput.value)));
    const emailValid = validateField(emailInput, emailError, validateEmail);
    
    if (!nameValid || !ageValid || !emailValid) {
      Notification.error('Please fix the errors in the form');
      return;
    }

    const name = nameInput.value.trim();
    const age = parseInt(ageInput.value);
    const email = emailInput.value.trim();
    const newPerson: Person = { name, age, email };
    
    Spinner.show();
    const response = await addPerson(newPerson);
    Spinner.hide();
    
    if (response.success) {
      Notification.success(response.message);
      nameInput.value = '';
      ageInput.value = '';
      emailInput.value = '';
      loadPersons();
    } else {
      Notification.error(response.message);
    }
  }

  function renderPersons(persons: Person[]) {
    if (persons.length === 0) {
      renderEmptyState('No persons found');
      return;
    }

    const html = persons.map(person => `
      <div class="person-card" data-id="${escapeHtml(person.id || '')}">
        <h3>${escapeHtml(person.name)}</h3>
        <p><strong>ID:</strong> ${escapeHtml(person.id || 'No ID')}</p>
        <p><strong>Age:</strong> ${person.age}</p>
        <p><strong>Email:</strong> ${escapeHtml(person.email)}</p>
        <div class="card-actions">
          <button class="btn btn-danger delete-person-btn" ${!person.id ? 'disabled' : ''}>Delete</button>
        </div>
      </div>
    `).join('');

    personsContainer.innerHTML = html;
    
    // Add event listeners to delete buttons
    document.querySelectorAll('.delete-person-btn').forEach(button => {
      button.addEventListener('click', handleDeletePerson);
    });
  }
  
  function renderEmptyState(message: string) {
    personsContainer.innerHTML = `
      <div class="empty-state">
        <p>${escapeHtml(message)}</p>
        <button class="btn btn-secondary" id="add-sample-btn">Add Sample Data</button>
      </div>
    `;
    
    // Add event listener to the sample data button
    const addSampleBtn = document.getElementById('add-sample-btn');
    if (addSampleBtn) {
      addSampleBtn.addEventListener('click', addSampleData);
    }
  }
  
  async function addSampleData() {
    const samplePersons = [
      { name: 'John Doe', age: 30, email: 'john@example.com' },
      { name: 'Jane Smith', age: 25, email: 'jane@example.com' },
      { name: 'Bob Johnson', age: 45, email: 'bob@example.com' }
    ];
    
    Spinner.show();
    
    let successCount = 0;
    for (const person of samplePersons) {
      const response = await addPerson(person);
      if (response.success) {
        successCount++;
      }
    }
    
    Spinner.hide();
    
    if (successCount > 0) {
      Notification.success(`Added ${successCount} sample persons`);
      loadPersons();
    } else {
      Notification.error('Failed to add sample data');
    }
  }
  
  // Helper function to escape HTML to prevent XSS
  function escapeHtml(unsafe: string): string {
    return unsafe
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  async function handleDeletePerson(event: Event) {
    const button = event.currentTarget as HTMLButtonElement;
    const personCard = button.closest('.person-card') as HTMLElement;
    const personId = personCard.dataset.id;
    
    if (!personId) {
      Notification.error('Cannot delete: Person ID is missing');
      return;
    }
    
    // Confirm deletion
    if (!confirm(`Are you sure you want to delete this person?`)) {
      return;
    }
    
    Spinner.show();
    
    try {
      const response = await deletePerson(personId);
      
      if (response.success) {
        Notification.success(response.message);
        // Reload the persons list
        loadPersons();
      } else {
        Notification.error(response.message);
      }
    } catch (error) {
      Notification.error('An unexpected error occurred');
      console.error('Error in delete handler:', error);
    } finally {
      Spinner.hide();
    }
  }
});
