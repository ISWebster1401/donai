-- Enforce valid inputs at the database level, matching lib/validation.ts.
update campaigns set blood_type = null where blood_type is not null and blood_type not in ('O+','O-','A+','A-','B+','B-','AB+','AB-');
alter table campaigns add constraint campaigns_blood_type_check check (blood_type is null or blood_type in ('O+','O-','A+','A-','B+','B-','AB+','AB-'));
alter table campaigns add constraint campaigns_goal_max_check check (goal <= 500);
alter table campaigns add constraint campaigns_first_name_length check (char_length(first_name) between 1 and 40);
alter table pledges add constraint pledges_first_name_length check (char_length(first_name) between 1 and 40);
alter table contacts add constraint contacts_phone_format check (phone ~ '^(\+?56)?9[0-9]{8}$') not valid;
