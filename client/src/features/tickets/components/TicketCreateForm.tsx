import { useNavigate } from 'react-router-dom';
import styles from './TicketForm.module.css';
import { useEffect, useState } from 'react';
import { ticketApi } from '../api/ticketApi';
import { userApi } from '../../users/api/userApi';

export function TicketCreateForm() {
  const navigate = useNavigate();

  // 🔴 TODO:
  // 1. set up controlled component state for: title, description, priority, category,
  //    reporterName, reporterEmail, assigneeId
  // 2. fetch users from GET /api/users on mount (for the assignee dropdown)
  // 3. implement client-side validation:
  //    - title: min 5 characters
  //    - description, reporterName: required
  //    - reporterEmail: required + valid email format
  //    display inline error messages under each field when invalid
  // 4. on submit, POST to /api/tickets with the form data,
  //    then navigate to /tickets/:id using the returned ticket id
  // 5. track a "submitting" state — disable the submit button and show "Saving..." while the request is in flight
  interface ErrorMessage {
    title:string,
    description:string,
    reporterEmail:string,
    reporterName:string
  }

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [priority, setPriority] = useState("low");
  const [category, setCategory] = useState("bug");
  const [reporterName, setReporterName] = useState("")
  const [reporterEmail, setReporterEmail] = useState("")
  const [data, setData] = useState<any[]>([])
  const [assigneeId, setAssigneeId] = useState<number>(1)
  const [errors, setErrors] = useState<ErrorMessage>({title:"", description:"",reporterName:"",reporterEmail:""});
  const [submitting, setSubmitting] = useState(false);
  useEffect(()=>{
    const fetchUser = async () => {
      const data = await userApi.getUser()
      setData(data.data)
    }
    fetchUser()
  },[])
  const validation = () => {
    let newErrors = {title:"", description:"",reporterName:"",reporterEmail:""};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
     if (title.length < 5){
      newErrors.title = "min 5 characters"

     }
     if (description.length === 0){
      newErrors.description = "Description required"
     }
     if (reporterName.length === 0){
      newErrors.reporterName = "Reporter name required"
     }
     if(reporterEmail.length === 0 ){
      newErrors.reporterEmail = "Reporter email required"
     }else if(!emailRegex.test(reporterEmail)){
      newErrors.reporterEmail = "Please enter a valid email address.";
     }

     setErrors(newErrors)
     return Object.values(newErrors).every((error) => error === "");
  }
  const handleSubmit = async (e:any) => {
    e.preventDefault()
    if (!validation()) {
      return 
    }
    try{
      setSubmitting(true);
      const payload = {
        title,
        description,
        priority,
        category,
        reporterName,
        reporterEmail,
        assigneeId,
      };
      
      const result = await ticketApi.create(payload);
      console.log(result);
      navigate(`/tickets/${result.data.data.id}`);
    }finally{
      setSubmitting(false)
    }
  }
  return (
    <div className={styles.container}>
      <h1>Create Ticket</h1>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label htmlFor="title">Title *</label>
          <input id="title" type="text" value={title} onChange={(e)=> setTitle(e.target.value)}/>
          {errors.title.length !== 0 && <p className={styles.error}>{errors.title}</p>}
        </div>

        <div className={styles.field}>
          <label htmlFor="description">Description *</label>
          <textarea id="description" rows={6} value={description} onChange={(e)=> setDescription(e.target.value)}/>
          {/* render error message here */}
          {errors.description.length !== 0 && <p className={styles.error}>{errors.description}</p>}
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="priority">Priority *</label>
            <select id="priority" value={priority} onChange={(e)=> setPriority(e.target.value)}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor="category">Category *</label>
            <select id="category" value={category} onChange={(e)=> setCategory(e.target.value)}>
              <option value="bug">Bug</option>
              <option value="feature_request">Feature Request</option>
              <option value="question">Question</option>
              <option value="account_issue">Account Issue</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="reporterName">Reporter Name *</label>
            <input id="reporterName" type="text" value={reporterName} onChange={(e)=> setReporterName(e.target.value)}/>
            {/* render error message here */}
            {errors.reporterName.length !== 0 && <p className={styles.error}>{errors.reporterName}</p>}

          </div>

          <div className={styles.field}>
            <label htmlFor="reporterEmail" >Reporter Email *</label>
            <input id="reporterEmail" type="email" value={reporterEmail} onChange={(e)=> setReporterEmail(e.target.value)}/>
            {/* render error message here */}
            {errors.reporterEmail.length !== 0 && <p className={styles.error}>{errors.reporterEmail}</p>}

          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="assigneeId">Assignee</label>

          <select id="assigneeId" value={assigneeId} onChange={(e)=> {
            
            setAssigneeId(
            Number(e.target.value))
            console.log(e.target.value)
            }}>
          {data.map((user) =>
            
            <option value={user.id} key={user.id}>{user.displayName}</option>
            )}
          </select>
        </div>

        <div className={styles.actions}>
          <button type="submit" className={styles.submitButton} disabled={submitting}>
          {submitting ? "Saving..." : "Create Ticket"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/tickets")}
            className={styles.cancelButton}
            
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
