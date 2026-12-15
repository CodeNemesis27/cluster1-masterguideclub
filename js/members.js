/* Member data for the Masterguide Club website.
   This is the only file you edit to add, remove or change members. */

/* ============================================================
   MEMBERS DATA — sample entries. Replace with your real members.
   Each member has these fields:
     name           full name
     role           position in the club
     dob            date of birth, YYYY-MM-DD
     address        home address
     date_invested  date of investiture, YYYY-MM-DD
     church         must be one of the names in CHURCHES below
     status         membership status: 'Active' or 'Inactive'
     photo          path to a portrait in the member-images folder, for
                    example 'member-images/member2.jpg' (leave '' to show
                    a generated initials portrait)
   ============================================================ */
var CHURCHES = [
  'Adams Center',
  'Davao Central',
  'Communal',
  'Madapo',
  'Mandug',
  'Panacan',
  'Matina Aplaya',
  'Veterans'
];

var MEMBERS = [
  {
    name: 'Maria Lourdes Villanueva', role: 'Club Director', dob: '1984-03-12', photo: 'member-images/member1.jpg',
    address: 'Purok 4, Brgy. Matina Crossing, Davao City 8000',
    date_invested: '2016-05-21', church: 'Davao Central', status: 'Active'
  },
  {
    name: 'Jerome Andres Dela Cruz', role: 'Associate Director', dob: '1979-08-27', photo: 'member-images/member2.jpg',
    address: 'Purok 12, Brgy. Buhangin Proper, Davao City 8000',
    date_invested: '2014-09-13', church: 'Communal', status: 'Active'
  },
  {
    name: 'Rosalinda Mae Cabahug', role: 'Secretary', dob: '1988-11-05', photo: '',
    address: 'Purok 7, Brgy. Toril Poblacion, Davao City 8000',
    date_invested: '2020-02-08', church: 'Madapo', status: 'Inactive'
  },
  {
    name: 'Nathaniel Joseph Bautista', role: 'Camp Coordinator', dob: '1991-01-19', photo: '',
    address: 'Purok 3, Brgy. Talomo Proper, Davao City 8000',
    date_invested: '2021-07-17', church: 'Adams Center', status: 'Active'
  },
  {
    name: 'Evangeline Grace Ramos', role: 'Training Officer', dob: '1976-06-30', photo: '',
    address: 'Purok 9, Brgy. Panacan, Davao City 8000',
    date_invested: '2008-11-29', church: 'Panacan', status: 'Active'
  },
  {
    name: 'Caleb Emmanuel Tan', role: 'Honors Instructor', dob: '1994-09-14', photo: '',
    address: 'Purok 2, Brgy. Lanang, Davao City 8000',
    date_invested: '2022-04-02', church: 'Veterans', status: 'Active'
  },
  {
    name: 'Ruth Angelica Pacatang', role: 'Community Service Lead', dob: '1986-04-22', photo: '',
    address: 'Purok 6, Brgy. Catalunan Grande, Davao City 8000',
    date_invested: '2018-10-06', church: 'Mandug', status: 'Inactive'
  },
  {
    name: 'Samuel David Ocampo', role: 'Treasurer', dob: '1982-12-02', photo: '',
    address: 'Purok 11, Brgy. Mintal, Davao City 8000',
    date_invested: '2015-03-14', church: 'Matina Aplaya', status: 'Active'
  }
];

// Warn in the browser console if a member's church or status is not valid.
MEMBERS.forEach(function (m) {
  if (CHURCHES.indexOf(m.church) === -1 && window.console) {
    console.warn('members.js: "' + m.name + '" has an unknown church: "' + m.church + '"');
  }
  if (m.status !== 'Active' && m.status !== 'Inactive' && window.console) {
    console.warn('members.js: "' + m.name + '" has an invalid status: "' + m.status + '" (use Active or Inactive)');
  }
});
