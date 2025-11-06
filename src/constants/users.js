// Generate 4000 users data
const firstNames = [
  'John', 'Jane', 'Mike', 'Sarah', 'David', 'Emily', 'Chris', 'Lisa', 'Tom', 'Anna',
  'Robert', 'Maria', 'James', 'Patricia', 'Michael', 'Jennifer', 'William', 'Linda',
  'Richard', 'Elizabeth', 'Joseph', 'Barbara', 'Thomas', 'Susan', 'Charles', 'Jessica',
  'Daniel', 'Matthew', 'Karen', 'Anthony', 'Nancy', 'Mark', 'Betty', 'Donald',
  'Margaret', 'Steven', 'Sandra', 'Paul', 'Ashley', 'Andrew', 'Kimberly', 'Joshua',
  'Kenneth', 'Donna', 'Kevin', 'Michelle', 'Brian', 'Carol', 'George', 'Amanda', 'Edward',
  'Dorothy', 'Ronald', 'Melissa', 'Timothy', 'Deborah', 'Jason', 'Stephanie', 'Jeffrey',
  'Rebecca', 'Ryan', 'Sharon', 'Jacob', 'Laura', 'Gary', 'Cynthia', 'Nicholas', 'Kathleen',
  'Eric', 'Amy', 'Jonathan', 'Angela', 'Stephen', 'Shirley', 'Larry', 'Justin',
  'Brenda', 'Scott', 'Pamela', 'Brandon', 'Emma', 'Benjamin', 'Nicole', 'Samuel', 'Helen',
  'Frank', 'Samantha', 'Gregory', 'Katherine', 'Raymond', 'Christine', 'Alexander', 'Debra',
  'Patrick', 'Rachel', 'Jack', 'Carolyn', 'Dennis', 'Janet', 'Jerry', 'Virginia', 'Tyler',
  'Aaron', 'Heather', 'Jose', 'Diane', 'Adam', 'Julie', 'Nathan', 'Joyce',
  'Henry', 'Victoria', 'Douglas', 'Kelly', 'Zachary', 'Christina', 'Peter', 'Joan',
  'Kyle', 'Evelyn', 'Noah', 'Judith', 'Ethan', 'Megan', 'Jeremy', 'Cheryl', 'Walter',
  'Andrea', 'Christian', 'Hannah', 'Keith', 'Jacqueline', 'Roger', 'Martha', 'Terry',
  'Gloria', 'Sean', 'Teresa', 'Gerald', 'Sara', 'Carl', 'Janice', 'Dylan',
  'Alan', 'Julia', 'Juan', 'Grace', 'Wayne', 'Judy', 'Roy', 'Theresa', 'Ralph', 'Madison',
  'Randy', 'Beverly', 'Eugene', 'Denise', 'Vincent', 'Marilyn', 'Russell', 'Amber',
  'Louis', 'Danielle', 'Philip', 'Brittany', 'Bobby', 'Diana', 'Johnny', 'Abigail',
  'Willie', 'Arthur', 'Lori', 'Lawrence', 'Alexis', 'Jesse'
]

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
  'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Wilson', 'Anderson', 'Thomas', 'Taylor',
  'Moore', 'Jackson', 'Martin', 'Lee', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark',
  'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen', 'King', 'Wright', 'Scott',
  'Torres', 'Nguyen', 'Hill', 'Flores', 'Green', 'Adams', 'Nelson', 'Baker', 'Hall',
  'Rivera', 'Campbell', 'Mitchell', 'Carter', 'Roberts', 'Gomez', 'Phillips', 'Evans',
  'Turner', 'Diaz', 'Parker', 'Cruz', 'Edwards', 'Collins', 'Reyes', 'Stewart', 'Morris',
  'Morales', 'Murphy', 'Cook', 'Rogers', 'Gutierrez', 'Ortiz', 'Morgan', 'Cooper', 'Peterson',
  'Bailey', 'Reed', 'Kelly', 'Howard', 'Ramos', 'Kim', 'Cox', 'Ward', 'Richardson', 'Watson',
  'Brooks', 'Chavez', 'Wood', 'James', 'Bennett', 'Gray', 'Mendoza', 'Ruiz', 'Hughes', 'Price',
  'Alvarez', 'Castillo', 'Sanders', 'Patel', 'Myers', 'Long', 'Ross', 'Foster', 'Jimenez', 'Powell',
  'Jenkins', 'Perry', 'Russell', 'Sullivan', 'Bell', 'Coleman', 'Butler', 'Henderson', 'Barnes',
  'Gonzales', 'Fisher', 'Vasquez', 'Simmons', 'Romero', 'Jordan', 'Patterson', 'Alexander', 'Hamilton',
  'Graham', 'Reynolds', 'Griffin', 'Wallace', 'Moreno', 'West', 'Cole', 'Hayes', 'Bryant', 'Herrera',
  'Gibson', 'Ellis', 'Tran', 'Medina', 'Aguilar', 'Stevens', 'Murray', 'Ford', 'Castro', 'Marshall',
  'Owens', 'Harrison', 'Fernandez', 'Mcdonald', 'Woods', 'Washington', 'Kennedy', 'Wells', 'Vargas',
  'Henry', 'Chen', 'Freeman', 'Webb', 'Tucker', 'Guzman', 'Burns', 'Crawford', 'Olson', 'Simpson',
  'Porter', 'Hunter', 'Gordon', 'Mendez', 'Silva', 'Shaw', 'Snyder', 'Mason', 'Dixon', 'Munoz',
  'Hunt', 'Hicks', 'Holmes', 'Palmer', 'Wagner', 'Black', 'Robertson', 'Boyd', 'Rose', 'Stone',
  'Arnold', 'Fox', 'Warren', 'Carpenter', 'Weaver', 'Greene', 'Lawrence', 'Elliott',
  'Sims', 'Austin', 'Peters', 'Kelley', 'Franklin', 'Lawson', 'Fields', 'Ryan', 'Schmidt',
  'Carr', 'Wheeler', 'Chapman', 'Oliver', 'Montgomery', 'Richards', 'Williamson',
  'Johnston', 'Banks', 'Meyer', 'Bishop', 'Mccoy', 'Howell', 'Morrison', 'Hansen',
  'Garza', 'Harvey', 'Little', 'Burton', 'Stanley', 'George', 'Jacobs', 'Reid',
  'Fuller', 'Lynch', 'Dean', 'Gilbert', 'Garrett', 'Welch', 'Larson', 'Frazier', 'Burke',
  'Hanson', 'Day', 'Fowler', 'Brewer', 'Hoffman', 'Carlson',
  'Pearson', 'Holland', 'Douglas', 'Fleming', 'Jensen', 'Byrd', 'Davidson', 'Hopkins',
  'May', 'Terry', 'Wade', 'Soto', 'Walters', 'Curtis', 'Neal', 'Caldwell', 'Lowe',
  'Jennings', 'Barnett', 'Graves', 'Horton', 'Shelton', 'Barrett', 'Obrien', 'Sutton',
  'Gregory', 'Mckinney', 'Lucas', 'Miles', 'Craig', 'Chambers', 'Holt', 'Lambert', 'Fletcher',
  'Watts', 'Bates', 'Hale', 'Rhodes', 'Pena', 'Beck', 'Newman', 'Haynes', 'Mcdaniel',
  'Lindsay', 'Luna', 'Foreman', 'Santos', 'Todd', 'Potter', 'Goodwin', 'Walton', 'Rowe',
  'Hampton', 'Ortega', 'Patton', 'Swanson', 'Valdez', 'Phelps', 'Rasmussen', 'Hancock', 'Lam',
  'Moyer', 'Salinas', 'Buchanan', 'Mccarthy', 'Dudley', 'Mcdowell', 'Hodges', 'Benton', 'Clayton',
  'Whitaker', 'Daniels', 'Briggs', 'Parks', 'Barton', 'Schwartz', 'Steele', 'Norton', 'Buckley', 'Page',
  'Mccormick', 'Benson', 'Gould', 'Mcmahon', 'Schneider', 'Gross', 'Manning', 'Fischer', 'Harmon',
  'Roy', 'Ray', 'Vaughn', 'Maldonado', 'Dunn', 'Burgess', 'Valentine'
]

const roles = ['Admin', 'User', 'Manager', 'Guest', 'Editor', 'Viewer', 'Moderator', 'Developer', 'Designer', 'Analyst']

// Generate 4000 users
const generateUsers = () => {
  const users = []
  for (let i = 1; i <= 4000; i++) {
    const firstName = firstNames[(i - 1) % firstNames.length]
    const lastName = lastNames[((i - 1) * 7) % lastNames.length]
    const name = `${firstName} ${lastName}`
    const email = `user${i}@example.com`
    const role = roles[(i - 1) % roles.length]
    
    users.push({
      id: i,
      name,
      email,
      role
    })
  }
  return users
}

export const USERS = generateUsers()
