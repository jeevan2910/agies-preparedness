import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
export default function AccessDenied(){return <div className="denied"><ShieldAlert size={42}/><h1>Access denied</h1><p>This page is restricted to Emergency Officials. Your responder account does not have permission to view or manage this area.</p><Link className="btn btn-primary" to="/responses">Return to my assignments</Link></div>}