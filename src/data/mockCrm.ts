export interface CRMCustomer {
  id: string;
  name: string;
  phone: string;
  pan: string;
  dob: string;
  monthlySalary: number;
  employmentType: string;
  address: string;
}

export const mockCrmData: CRMCustomer[] = [
  {
    id: "CUS001",
    name: "Rahul Sharma",
    phone: "9876543210",
    pan: "ABCDE1234A",
    dob: "1990-05-15",
    monthlySalary: 75000,
    employmentType: "salaried",
    address: "123, MG Road, Bangalore, Karnataka 560001"
  },
  {
    id: "CUS002",
    name: "Priya Patel",
    phone: "9876543211",
    pan: "FGHIJ5678B",
    dob: "1988-08-22",
    monthlySalary: 55000,
    employmentType: "salaried",
    address: "456, Park Street, Mumbai, Maharashtra 400001"
  },
  {
    id: "CUS003",
    name: "Amit Kumar",
    phone: "9876543212",
    pan: "KLMNO9012C",
    dob: "1985-12-10",
    monthlySalary: 40000,
    employmentType: "self-employed",
    address: "789, Civil Lines, Delhi 110001"
  },
  {
    id: "CUS004",
    name: "Sneha Reddy",
    phone: "9876543213",
    pan: "PQRST3456A",
    dob: "1992-03-28",
    monthlySalary: 95000,
    employmentType: "salaried",
    address: "321, Jubilee Hills, Hyderabad, Telangana 500033"
  },
  {
    id: "CUS005",
    name: "Vikram Singh",
    phone: "9876543214",
    pan: "UVWXY7890B",
    dob: "1987-07-05",
    monthlySalary: 28000,
    employmentType: "contract",
    address: "654, Sector 17, Chandigarh 160017"
  }
];

export const findCustomerByPhone = (phone: string): CRMCustomer | null => {
  const normalizedPhone = phone.replace(/\D/g, '').slice(-10);
  return mockCrmData.find(c => c.phone === normalizedPhone) || null;
};

export const findCustomerByPan = (pan: string): CRMCustomer | null => {
  const normalizedPan = pan.toUpperCase().trim();
  return mockCrmData.find(c => c.pan === normalizedPan) || null;
};
