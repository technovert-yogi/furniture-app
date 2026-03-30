import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../users/user.entity';
import { Category } from '../categories/category.entity';
import { Furniture } from '../furniture/furniture.entity';
import { Service } from '../services/service.entity';

@Injectable()
export class SeedService implements OnModuleInit {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
    @InjectRepository(Furniture)
    private readonly furnitureRepository: Repository<Furniture>,
    @InjectRepository(Service)
    private readonly serviceRepository: Repository<Service>,
  ) {}

  async onModuleInit() {
    const categoryCount = await this.categoryRepository.count();
    if (categoryCount === 0) {
      console.log('Seeding database...');
      await this.seed();
      console.log('Database seeded successfully!');
    }
  }

  private async seed() {
    // Create test user
    const hashedPassword = await bcrypt.hash('password123', 10);
    await this.userRepository.save(
      this.userRepository.create({
        fullName: 'Test User',
        email: 'test@furniture.com',
        password: hashedPassword,
        phone: '+1234567890',
      }),
    );

    // Create categories
    const categories = await this.categoryRepository.save([
      {
        name: 'Antique',
        description:
          'Timeless antique furniture pieces with rich history and elegant craftsmanship from bygone eras.',
        imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
      },
      {
        name: 'Wooden',
        description:
          'Premium solid wood furniture crafted from oak, walnut, teak, and mahogany for lasting beauty.',
        imageUrl: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800',
      },
      {
        name: 'Marble',
        description:
          'Luxurious marble furniture featuring natural stone patterns, perfect for sophisticated interiors.',
        imageUrl: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800',
      },
      {
        name: 'Glass',
        description:
          'Modern glass furniture with sleek designs that add transparency and lightness to any space.',
        imageUrl: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=800',
      },
      {
        name: 'Metal',
        description:
          'Industrial and contemporary metal furniture with bold lines and durable construction.',
        imageUrl: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800',
      },
      {
        name: 'Rattan',
        description:
          'Natural rattan and wicker furniture bringing warmth and tropical charm to indoor and outdoor spaces.',
        imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
      },
    ]);

    // Create furniture items
    const furnitureData = [
      // Antique
      {
        name: 'Victorian Writing Desk',
        description:
          'A beautifully restored Victorian-era writing desk with intricate carved details, multiple drawers with brass handles, and a rich mahogany finish. This piece dates back to the 1880s and showcases the exceptional craftsmanship of the period.',
        price: 2499.99,
        images: [
          'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800',
          'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800',
        ],
        dimensions: '120cm x 60cm x 75cm',
        material: 'Mahogany with Brass Accents',
        category: categories[0],
        isFeatured: true,
        rating: 4.8,
      },
      {
        name: 'Antique Chesterfield Sofa',
        description:
          'Classic Chesterfield sofa upholstered in genuine aged leather with deep button tufting and rolled arms. A statement piece that brings old-world charm to any living room.',
        price: 3899.99,
        images: [
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
          'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800',
        ],
        dimensions: '210cm x 90cm x 80cm',
        material: 'Aged Leather and Hardwood',
        category: categories[0],
        isFeatured: true,
        rating: 4.9,
      },
      {
        name: 'Baroque Mirror Frame',
        description:
          'Ornate Baroque-style mirror with hand-carved wooden frame finished in antique gold leaf. A stunning decorative accent for hallways and living rooms.',
        price: 899.99,
        images: [
          'https://images.unsplash.com/photo-1618220179428-22790b461013?w=800',
        ],
        dimensions: '90cm x 120cm x 5cm',
        material: 'Hand-carved Wood with Gold Leaf',
        category: categories[0],
        isFeatured: false,
        rating: 4.5,
      },
      {
        name: 'Art Deco Cabinet',
        description:
          'Elegant Art Deco display cabinet from the 1920s featuring geometric patterns, glass shelving, and a walnut veneer exterior.',
        price: 1799.99,
        images: [
          'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800',
        ],
        dimensions: '100cm x 45cm x 180cm',
        material: 'Walnut Veneer with Glass',
        category: categories[0],
        isFeatured: false,
        rating: 4.6,
      },
      {
        name: 'Colonial Rocking Chair',
        description:
          'Handcrafted colonial-style rocking chair with spindle back design and smooth curved rockers. Perfect for a cozy reading nook.',
        price: 699.99,
        images: [
          'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800',
        ],
        dimensions: '65cm x 80cm x 110cm',
        material: 'Solid Oak',
        category: categories[0],
        isFeatured: false,
        rating: 4.3,
      },
      // Wooden
      {
        name: 'Scandinavian Dining Table',
        description:
          'Minimalist Scandinavian dining table made from solid white oak with tapered legs and a smooth satin finish. Seats 6-8 comfortably.',
        price: 1299.99,
        images: [
          'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800',
          'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?w=800',
        ],
        dimensions: '180cm x 90cm x 75cm',
        material: 'Solid White Oak',
        category: categories[1],
        isFeatured: true,
        rating: 4.7,
      },
      {
        name: 'Walnut Bookshelf',
        description:
          'Floor-to-ceiling walnut bookshelf with adjustable shelves and a ladder-style design. Combines storage with a modern aesthetic.',
        price: 999.99,
        images: [
          'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800',
        ],
        dimensions: '120cm x 35cm x 200cm',
        material: 'American Black Walnut',
        category: categories[1],
        isFeatured: true,
        rating: 4.6,
      },
      {
        name: 'Teak Platform Bed',
        description:
          'Japanese-inspired low platform bed crafted from sustainably sourced teak. Features a clean, floating design with integrated nightstands.',
        price: 1899.99,
        images: [
          'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800',
        ],
        dimensions: '200cm x 180cm x 35cm',
        material: 'Sustainable Teak',
        category: categories[1],
        isFeatured: false,
        rating: 4.8,
      },
      {
        name: 'Cedar Chest Trunk',
        description:
          'Aromatic cedar storage chest with dovetail joints and a hand-rubbed oil finish. Naturally protects stored linens and textiles.',
        price: 549.99,
        images: [
          'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800',
        ],
        dimensions: '100cm x 50cm x 55cm',
        material: 'Aromatic Red Cedar',
        category: categories[1],
        isFeatured: false,
        rating: 4.4,
      },
      {
        name: 'Oak Console Table',
        description:
          'Rustic oak console table with live edge top and hairpin legs. A beautiful blend of natural and industrial design for entryways.',
        price: 749.99,
        images: [
          'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=800',
        ],
        dimensions: '140cm x 40cm x 80cm',
        material: 'Live Edge Oak',
        category: categories[1],
        isFeatured: false,
        rating: 4.5,
      },
      // Marble
      {
        name: 'Carrara Marble Coffee Table',
        description:
          'Stunning coffee table with a genuine Carrara marble top featuring natural grey veining, resting on a sleek brushed brass base.',
        price: 1599.99,
        images: [
          'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800',
          'https://images.unsplash.com/photo-1618220179428-22790b461013?w=800',
        ],
        dimensions: '120cm x 60cm x 40cm',
        material: 'Carrara Marble with Brass Base',
        category: categories[2],
        isFeatured: true,
        rating: 4.9,
      },
      {
        name: 'Marble Dining Set',
        description:
          'Complete dining set featuring a round black marble table top with gold veining on a pedestal base, paired with 4 velvet upholstered chairs.',
        price: 3299.99,
        images: [
          'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800',
        ],
        dimensions: '130cm diameter x 75cm',
        material: 'Black Marble with Gold Veining',
        category: categories[2],
        isFeatured: true,
        rating: 4.7,
      },
      {
        name: 'Marble Side Table',
        description:
          'Elegant Calacatta marble side table with a circular top and a tapered matte black steel base. Perfect bedside or accent piece.',
        price: 699.99,
        images: [
          'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800',
        ],
        dimensions: '45cm diameter x 55cm',
        material: 'Calacatta Marble',
        category: categories[2],
        isFeatured: false,
        rating: 4.5,
      },
      {
        name: 'Marble Bathroom Vanity',
        description:
          'Luxurious bathroom vanity with a white marble countertop, undermount sink, and warm walnut cabinet base with soft-close drawers.',
        price: 2199.99,
        images: [
          'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800',
        ],
        dimensions: '90cm x 50cm x 85cm',
        material: 'White Marble and Walnut',
        category: categories[2],
        isFeatured: false,
        rating: 4.6,
      },
      {
        name: 'Marble Console',
        description:
          'Green marble console table with waterfall edges and a polished finish. A striking statement piece for modern interiors.',
        price: 1899.99,
        images: [
          'https://images.unsplash.com/photo-1618220179428-22790b461013?w=800',
        ],
        dimensions: '150cm x 40cm x 80cm',
        material: 'Green Marble',
        category: categories[2],
        isFeatured: false,
        rating: 4.4,
      },
      // Glass
      {
        name: 'Tempered Glass Desk',
        description:
          'Modern executive desk with a thick tempered glass top and a chrome Z-frame base. Spacious surface with cable management solutions.',
        price: 899.99,
        images: [
          'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800',
          'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=800',
        ],
        dimensions: '160cm x 80cm x 75cm',
        material: 'Tempered Glass and Chrome',
        category: categories[3],
        isFeatured: true,
        rating: 4.5,
      },
      {
        name: 'Glass Curio Cabinet',
        description:
          'Full glass display cabinet with LED lighting, mirrored back panel, and tempered glass shelves. Ideal for showcasing collectibles.',
        price: 1199.99,
        images: [
          'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800',
        ],
        dimensions: '80cm x 40cm x 180cm',
        material: 'Tempered Glass with LED',
        category: categories[3],
        isFeatured: false,
        rating: 4.3,
      },
      {
        name: 'Frosted Glass Room Divider',
        description:
          'Elegant 3-panel frosted glass room divider with aluminum frame. Allows light to pass through while providing privacy.',
        price: 649.99,
        images: [
          'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800',
        ],
        dimensions: '180cm x 2cm x 180cm',
        material: 'Frosted Glass and Aluminum',
        category: categories[3],
        isFeatured: false,
        rating: 4.2,
      },
      {
        name: 'Glass Nesting Tables Set',
        description:
          'Set of 3 nesting tables with clear tempered glass tops and brushed gold metal frames. Versatile and space-saving design.',
        price: 499.99,
        images: [
          'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=800',
        ],
        dimensions: '50cm/40cm/30cm diameter',
        material: 'Clear Glass and Gold Metal',
        category: categories[3],
        isFeatured: false,
        rating: 4.4,
      },
      {
        name: 'Glass TV Console',
        description:
          'Sleek floating-style TV console with black tempered glass shelves and stainless steel supports. Accommodates TVs up to 65 inches.',
        price: 799.99,
        images: [
          'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800',
        ],
        dimensions: '160cm x 45cm x 50cm',
        material: 'Black Tempered Glass',
        category: categories[3],
        isFeatured: true,
        rating: 4.6,
      },
      // Metal
      {
        name: 'Industrial Bar Cart',
        description:
          'Vintage industrial bar cart with blackened steel frame, reclaimed wood shelves, and large rubber wheels. A moveable cocktail station.',
        price: 449.99,
        images: [
          'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800',
          'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800',
        ],
        dimensions: '80cm x 40cm x 85cm',
        material: 'Blackened Steel and Reclaimed Wood',
        category: categories[4],
        isFeatured: true,
        rating: 4.7,
      },
      {
        name: 'Steel Frame Dining Chair Set',
        description:
          'Set of 4 industrial dining chairs with powder-coated steel frames and contoured wooden seats. Stackable for easy storage.',
        price: 599.99,
        images: [
          'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800',
        ],
        dimensions: '45cm x 50cm x 85cm each',
        material: 'Powder-Coated Steel and Elm Wood',
        category: categories[4],
        isFeatured: false,
        rating: 4.3,
      },
      {
        name: 'Copper Pendant Lamp Stand',
        description:
          'Adjustable floor lamp stand in brushed copper finish with a minimalist arc design. Pairs beautifully with Edison bulbs.',
        price: 349.99,
        images: [
          'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800',
        ],
        dimensions: '40cm x 40cm x 175cm',
        material: 'Brushed Copper',
        category: categories[4],
        isFeatured: false,
        rating: 4.5,
      },
      {
        name: 'Iron Canopy Bed Frame',
        description:
          'Romantic wrought iron canopy bed frame with a matte black finish and clean geometric lines. Available in Queen size.',
        price: 1299.99,
        images: [
          'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800',
        ],
        dimensions: '160cm x 200cm x 210cm',
        material: 'Wrought Iron',
        category: categories[4],
        isFeatured: false,
        rating: 4.6,
      },
      {
        name: 'Metal Wire Storage Unit',
        description:
          'Modern open storage shelving unit in gold-finished metal wire construction. Five tiers for flexible display and organization.',
        price: 399.99,
        images: [
          'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800',
        ],
        dimensions: '90cm x 35cm x 180cm',
        material: 'Gold-Finished Metal Wire',
        category: categories[4],
        isFeatured: false,
        rating: 4.1,
      },
      // Rattan
      {
        name: 'Rattan Peacock Chair',
        description:
          'Iconic peacock-style rattan chair with a dramatic fan-shaped back and plush cream cushion. A bohemian statement piece.',
        price: 799.99,
        images: [
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
          'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800',
        ],
        dimensions: '90cm x 75cm x 150cm',
        material: 'Natural Rattan',
        category: categories[5],
        isFeatured: true,
        rating: 4.8,
      },
      {
        name: 'Wicker Outdoor Sofa Set',
        description:
          'All-weather wicker outdoor sofa set including 2-seat sofa, 2 armchairs, and a coffee table. UV-resistant with waterproof cushions.',
        price: 1899.99,
        images: [
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
        ],
        dimensions: '180cm x 75cm x 80cm (sofa)',
        material: 'Synthetic Wicker and Aluminum',
        category: categories[5],
        isFeatured: true,
        rating: 4.6,
      },
      {
        name: 'Rattan Hanging Egg Chair',
        description:
          'Trendy hanging egg chair woven from natural rattan with a sturdy steel stand and a thick, comfortable cushion.',
        price: 649.99,
        images: [
          'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800',
        ],
        dimensions: '100cm x 100cm x 195cm',
        material: 'Rattan and Steel',
        category: categories[5],
        isFeatured: false,
        rating: 4.7,
      },
      {
        name: 'Bamboo Rattan Sideboard',
        description:
          'Handwoven rattan sideboard with bamboo frame, two woven doors, and ample interior shelving. Adds natural texture to dining rooms.',
        price: 899.99,
        images: [
          'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800',
        ],
        dimensions: '150cm x 45cm x 80cm',
        material: 'Bamboo and Rattan',
        category: categories[5],
        isFeatured: false,
        rating: 4.4,
      },
      {
        name: 'Rattan Nightstand',
        description:
          'Charming rattan nightstand with a woven body, natural finish, and a single open shelf. Lightweight yet sturdy bedside companion.',
        price: 249.99,
        images: [
          'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800',
        ],
        dimensions: '45cm x 40cm x 55cm',
        material: 'Natural Rattan',
        category: categories[5],
        isFeatured: false,
        rating: 4.2,
      },
    ];

    for (const item of furnitureData) {
      const furniture = this.furnitureRepository.create({
        name: item.name,
        description: item.description,
        price: item.price,
        images: item.images,
        dimensions: item.dimensions,
        material: item.material,
        category: item.category,
        isFeatured: item.isFeatured,
        rating: item.rating,
      });
      await this.furnitureRepository.save(furniture);
    }

    // Seed services
    const servicesData = [
      {
        title: 'Interior Design Consultation',
        description:
          'Our expert interior designers will visit your home or office to understand your space, lifestyle, and preferences. We provide a comprehensive design plan including furniture layout, color schemes, material recommendations, and a detailed mood board. This service includes two revision rounds and a final presentation.',
        imageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800',
        price: 299.99,
        duration: '2-3 hours',
        features:
          'On-site visit|Personalized mood board|Furniture layout plan|Color scheme recommendation|2 revision rounds|Digital presentation',
        isActive: true,
      },
      {
        title: 'Furniture Assembly & Installation',
        description:
          'Professional assembly and installation service for all furniture purchased through Furnique. Our skilled technicians will carefully assemble your furniture, ensure proper placement, and handle all packaging disposal. We guarantee a damage-free installation.',
        imageUrl: 'https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=800',
        price: 149.99,
        duration: '1-4 hours',
        features:
          'Professional technicians|Damage-free guarantee|Packaging disposal|Furniture placement|Wall mounting included|Same-week scheduling',
        isActive: true,
      },
      {
        title: 'Room Makeover Package',
        description:
          'Transform any room in your home with our complete makeover package. Includes design consultation, furniture selection from our catalog, delivery, installation, and styling. Perfect for living rooms, bedrooms, dining rooms, or home offices.',
        imageUrl: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800',
        price: 1999.99,
        duration: '1-2 weeks',
        features:
          'Full design consultation|Furniture selection|Priority delivery|Professional installation|Room styling|Accessory selection|30-day satisfaction guarantee',
        isActive: true,
      },
      {
        title: 'Furniture Restoration',
        description:
          'Breathe new life into your cherished furniture pieces. Our master craftsmen specialize in restoring antique and vintage furniture, including wood refinishing, upholstery replacement, structural repairs, and hardware restoration. Each piece is treated with care and expertise.',
        imageUrl: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800',
        price: 499.99,
        duration: '1-3 weeks',
        features:
          'Expert assessment|Wood refinishing|Upholstery replacement|Structural repairs|Hardware restoration|Before/after documentation',
        isActive: true,
      },
      {
        title: 'Custom Furniture Design',
        description:
          'Have a unique vision? Our design team will work with you to create bespoke furniture pieces tailored to your exact specifications. From concept sketches to material selection and final production, we bring your dream furniture to life.',
        imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
        price: 2499.99,
        duration: '4-8 weeks',
        features:
          'Concept sketches|3D rendering|Material selection|Handcrafted production|Quality inspection|White-glove delivery',
        isActive: true,
      },
      {
        title: 'Space Planning & Layout',
        description:
          'Maximize the potential of your space with our professional space planning service. We create detailed floor plans with optimal furniture placement, traffic flow analysis, and spatial harmony. Ideal for new homes, offices, or renovation projects.',
        imageUrl: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=800',
        price: 199.99,
        duration: '1-2 hours',
        features:
          'Detailed floor plan|Traffic flow analysis|Furniture placement guide|Scale drawings|Digital walkthrough|Lighting recommendations',
        isActive: true,
      },
      {
        title: 'Home Staging',
        description:
          'Preparing to sell your home? Our home staging service transforms your property to appeal to potential buyers. We strategically place furniture and accessories to highlight your home\'s best features and create an inviting atmosphere.',
        imageUrl: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800',
        price: 899.99,
        duration: '1-2 days',
        features:
          'Property assessment|Furniture rental included|Professional styling|Photography-ready|Up to 30 days staging|De-staging included',
        isActive: true,
      },
      {
        title: 'Furniture Care & Maintenance',
        description:
          'Keep your furniture looking pristine with our professional care and maintenance service. We offer deep cleaning, polishing, protective coating, and seasonal maintenance for all types of furniture materials including wood, leather, marble, and fabric.',
        imageUrl: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800',
        price: 129.99,
        duration: '2-4 hours',
        features:
          'Deep cleaning|Polishing & buffing|Protective coating|Stain treatment|Material-specific care|Maintenance schedule',
        isActive: true,
      },
    ];

    for (const item of servicesData) {
      const service = this.serviceRepository.create(item);
      await this.serviceRepository.save(service);
    }
  }
}
