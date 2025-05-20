import { getPersons, addPerson } from './services/personService';
import { Person } from './types/Person';

export function initializeApp(): void {
  console.log('Application initialized');
  
  // Example of loading persons
  loadPersons();
  
  // Set up event listeners
  setupEventListeners();
}

async function loadPersons(): Promise<void> {
  const result = await getPersons();
  
  const personListElement = document.getElementById('person-list');
  if (!personListElement) return;
  
  if (result.success && result.data) {
    personListElement.innerHTML = '';
    
    result.data.forEach(person => {
      const personElement = document.createElement('div');
      personElement.className = 'person-item';
      personElement.innerHTML = `
        <h3>${person.name}</h3>
        <p>Age: ${person.age}</p>
        <p>Email: ${person.email}</p>
      `;
      personListElement.appendChild(personElement);
    });
  } else {
    personListElement.innerHTML = `<p class="error">Error loading persons: ${result.message}</p>`;
  }
}

function setupEventListeners(): void {
  const addPersonForm = document.getElementById('add-person-form') as HTMLFormElement;
  
  if (addPersonForm) {
    addPersonForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      
      const nameInput = document.getElementById('name') as HTMLInputElement;
      const ageInput = document.getElementById('age') as HTMLInputElement;
      const emailInput = document.getElementById('email') as HTMLInputElement;
      
      const newPerson: Person = {
        name: nameInput.value,
        age: parseInt(ageInput.value, 10),
        email: emailInput.value
      };
      
      const result = await addPerson(newPerson);
      
      if (result.success) {
        // Clear form
        addPersonForm.reset();
        
        // Reload the person list
        loadPersons();
      } else {
        alert(`Error adding person: ${result.message}`);
      }
    });
  }
}