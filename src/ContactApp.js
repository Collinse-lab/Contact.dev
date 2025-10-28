import { useState } from 'react';

function FilterableContactList({ contacts }) {
  const [filterText, setFilterText] = useState('');
  const [inContactListOnly, setInContactListOnly] = useState(false);

  return (
    <div>
      <SearchBar 
        filterText={filterText} 
        inContactListOnly={inContactListOnly} 
        onFilterTextChange={setFilterText} 
        onInContactListOnlyChange={setInContactListOnly} 
      />
      <ContactList
        contacts={contacts} 
        filterText={filterText}
        inContactListOnly={inContactListOnly} 
      />
    </div>
  );
}

function ContactList({ contacts, filterText, inContactListOnly }) {
  const filteredContacts = contacts
    .filter(contact => {
      // Filter by text
      if (!contact.name.toLowerCase().includes(filterText.toLowerCase())) {
        return false;
      }
      
      // Filter by availability if checkbox is checked
      if (inContactListOnly && !contact.available) {
        return false;
      }
      
      return true;
    })
    // Sort contacts alphabetically by name.
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Number</th>
        </tr>
      </thead>
      <tbody>
        {filteredContacts.map(contact => (
          <tr key={contact.name}>
            <td>{contact.name}</td>
            <td>{contact.number}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function SearchBar({
  filterText,
  inContactListOnly,
  onFilterTextChange,
  onInContactListOnlyChange
}) {
  return (
    <form>
      <input 
        type="text" 
        value={filterText} 
        placeholder="Search..." 
        onChange={(e) => onFilterTextChange(e.target.value)} 
      />
      <label>
        <input 
          type="checkbox" 
          checked={inContactListOnly} 
          onChange={(e) => onInContactListOnlyChange(e.target.checked)} 
        />
        {' '}
        Only show contacts in the list
      </label>
    </form>
  );
}

const CONTACTS = [
  { name: "James", number: "0123456789", available: true },
  { name: "John", number: "0213456789", available: false },
  { name: "Andrew", number: "0132456789", available: true },
  { name: "Peter", number: "0124356789", available: false },
  { name: "Crosby", number: "0123546789", available: true },
  { name: "Benard", number: "0123465789", available: true },
  { name: "Daniel", number: "0123457689", available: false },
  { name: "Esther", number: "0123456879", available: true },
  { name: "Sedrick", number: "0123456798", available: true },
];

export default function ContactApp() {
  return <FilterableContactList contacts={CONTACTS} />;
}