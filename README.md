# Job portal and Apply for job

Create the application that contains the following features and screens.

## Job List Screen

Create the job list screen with 4 or 5 jobs with sample static data. Add search textbox above the list to filter the jobs based on the title.

Every job list should have the apply for job action.

Show job details on modal when clicking the job title on any particular list.

### Attributes

1. Job Title (string)
1. Name of the company
1. Experience Required (number)
1. Skills Required(string - comma seperated)
1. Job Description (string)

## Apply for Job

Show the form to apply for a job on modal when the user clicks the Apply button from the job list. The form should contain the following attributes.

1. First Name (string)
1. Last Name (string)
1. Email (string)
1. About Me (string)

"Validate the above attributes"

After clicking the submit button the selected job need to marked as "applied". Then disable the apply button and show the applied tag on the list.

## Tech Stack

1. Use TypeScript instead of JavaScript.
1. Use redux for handle the state for application.
1. Use BootStrap for UI.

## Note

Do not need to persist the data and use the back-end server. Just use the reducers to handle the state.

## Assesment

- Using TypeScript - 15
- Using Redux - 25
- Using Bootstrap - 10
- Job List Screen(Based on layout and look) - 25
- Apply for Job (Design and funcationality) - 25
