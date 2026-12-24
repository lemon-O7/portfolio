import mongoose from 'mongoose';
import { Message } from '../models/Message.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitContact(req, res, next) {
  try {
    const body = req.body && typeof req.body === 'object' ? req.body : {};

    // Hidden honeypot field: silently accept bot submissions without persisting
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      return res.status(200).json({
        ok: true,
        message: 'Message received. Thank you for reaching out.',
      });
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    const fieldErrors = {};

    if (!name) {
      fieldErrors.name = 'Name is required.';
    } else if (name.length > 100) {
      fieldErrors.name = 'Name must be 100 characters or fewer.';
    }

    if (!email) {
      fieldErrors.email = 'Email is required.';
    } else if (email.length > 254 || !EMAIL_REGEX.test(email)) {
      fieldErrors.email = 'Please provide a valid email address.';
    }

    if (!message) {
      fieldErrors.message = 'Message is required.';
    } else if (message.length < 10) {
      fieldErrors.message = 'Message must be at least 10 characters.';
    } else if (message.length > 2000) {
      fieldErrors.message = 'Message must be 2000 characters or fewer.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      return res.status(400).json({
        error: 'Please check your form fields and try again.',
        fields: fieldErrors,
      });
    }

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        error: 'Contact service is temporarily unavailable. Please email directly.',
      });
    }

    await Message.create({ name, email, message });

    return res.status(201).json({
      ok: true,
      message: 'Message received. Thank you for reaching out.',
    });
  } catch (error) {
    return next(error);
  }
}
