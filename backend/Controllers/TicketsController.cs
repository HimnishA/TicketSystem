using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using TicketsApi.Models;


namespace TicketsApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TicketsController : ControllerBase
    {
        [HttpGet]
        public ActionResult<IEnumerable<Ticket>> Get()
        {
            var tickets = new List<Ticket>
{
new Ticket
{
Id = 1,
ShortDescription = "Login not working",
Description = "Users are unable to login using Google SSO.",
CreatedDate = new DateTime(2025, 6, 15),
Severity = "High",
TargetDate = new DateTime(2025, 6, 20),
Status = "Open"
},
new Ticket
{
Id = 2,
ShortDescription = "Typo on About page",
Description = "Small typo in the company description paragraph.",
CreatedDate = new DateTime(2025, 5, 10),
Severity = "Low",
TargetDate = null,
Status = "Closed"
},
new Ticket
{
Id = 3,
ShortDescription = "Slow report generation",
Description = "Monthly reports take more than 5 minutes to generate.",
CreatedDate = new DateTime(2025, 6, 1),
Severity = "Medium",
TargetDate = new DateTime(2025, 6, 30),
Status = "In Progress"
}
};


            return Ok(tickets);
        }
    }
}