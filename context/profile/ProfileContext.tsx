import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useAuth } from '../auth/AuthContext';

// Define the Person type
export interface Person {
  id: string;
  name: string;
  status: 'Active' | 'Inactive';
  plan: 'Free' | 'Upgrade';
  email: string;
  phone: string;
  gender: 'Male' | 'Female';
}

// Initial data
const initialPersonsData: Person[] = [
  {
    id: "a3k9m2",
    name: "Sarah Johnson",
    status: "Active",
    plan: "Upgrade",
    email: "sarah.johnson@email.com",
    phone: "+1-555-0123",
    gender: "Female"
  },
  {
    id: "b7x4n1",
    name: "Michael Chen",
    status: "Active",
    plan: "Free",
    email: "michael.chen@email.com",
    phone: "+1-555-0124",
    gender: "Male"
  },
  {
    id: "c2p8q5",
    name: "Emily Rodriguez",
    status: "Inactive",
    plan: "Free",
    email: "emily.rodriguez@email.com",
    phone: "+1-555-0125",
    gender: "Female"
  },
  {
    id: "d6r1w9",
    name: "James Wilson",
    status: "Active",
    plan: "Upgrade",
    email: "james.wilson@email.com",
    phone: "+1-555-0126",
    gender: "Male"
  },
  {
    id: "e5t3y7",
    name: "Priya Patel",
    status: "Active",
    plan: "Upgrade",
    email: "priya.patel@email.com",
    phone: "+91-98765-43210",
    gender: "Female"
  },
  {
    id: "f8u2i4",
    name: "David Kim",
    status: "Inactive",
    plan: "Upgrade",
    email: "david.kim@email.com",
    phone: "+1-555-0128",
    gender: "Male"
  },
  {
    id: "g1o6a8",
    name: "Amanda Foster",
    status: "Active",
    plan: "Free",
    email: "amanda.foster@email.com",
    phone: "+1-555-0129",
    gender: "Female"
  },
  {
    id: "h4s9d3",
    name: "Carlos Martinez",
    status: "Inactive",
    plan: "Free",
    email: "carlos.martinez@email.com",
    phone: "+1-555-0130",
    gender: "Male"
  },
  {
    id: "j7f2k6",
    name: "Lisa Thompson",
    status: "Active",
    plan: "Upgrade",
    email: "lisa.thompson@email.com",
    phone: "+1-555-0131",
    gender: "Female"
  },
  {
    id: "k9l5m0",
    name: "Ahmed Hassan",
    status: "Active",
    plan: "Free",
    email: "ahmed.hassan@email.com",
    phone: "+971-50-123-4567",
    gender: "Male"
  }
];

// Define the context type
interface PersonsContextType {
  persons: Person[];
  addPerson: (person: Person) => void;
  updatePerson: (id: string, updatedPerson: Partial<Person>) => void;
  deletePerson: (id: string) => void;
  getPersonById: (id: string) => Person | undefined;
  filterByStatus: (status: 'Active' | 'Inactive') => Person[];
  filterByPlan: (plan: 'Free' | 'Upgrade') => Person[];
}

// Create the context
const PersonsContext = createContext<PersonsContextType | undefined>(undefined);

// Provider component
export const PersonsProvider = ({ children }: { children: ReactNode }) => {
  const [persons, setPersons] = useState<Person[]>(initialPersonsData);

  // Add a new person
  const addPerson = (person: Person) => {
    setPersons((prev) => [...prev, person]);
  };

  // Update an existing person
  const updatePerson = (id: string, updatedPerson: Partial<Person>) => {
    setPersons((prev) =>
      prev.map((person) =>
        person.id === id ? { ...person, ...updatedPerson } : person
      )
    );
  };
  

  // Delete a person
  const deletePerson = (id: string) => {
    setPersons((prev) => prev.filter((person) => person.id !== id));
  };

  // Get a person by ID
  const getPersonById = (id: string) => {
    return persons.find((person) => person.id === id);
  };

  // Filter persons by status
  const filterByStatus = (status: 'Active' | 'Inactive') => {
    return persons.filter((person) => person.status === status);
  };

  // Filter persons by plan
  const filterByPlan = (plan: 'Free' | 'Upgrade') => {
    return persons.filter((person) => person.plan === plan);
  };

  const value = {
    persons,
    addPerson,
    updatePerson,
    deletePerson,
    getPersonById,
    filterByStatus,
    filterByPlan,
  };

  return (
    <PersonsContext.Provider value={value}>
      {children}
    </PersonsContext.Provider>
  );
};

// Custom hook to use the context
export const usePersons = () => {
  const context = useContext(PersonsContext);
  if (context === undefined) {
    throw new Error('usePersons must be used within a PersonsProvider');
  }
  return context;
};

export const useCurrentUser = () => {
  const { persons, getPersonById } = usePersons();
  const { user } = useAuth(); // Get from your auth context
  
  // Find person by email matching auth user
  const currentUser = persons.find(p => p.email === user?.email) || persons[0];
  return currentUser;
};